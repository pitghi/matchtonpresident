#!/usr/bin/env python3
"""Découpe une prise de voix off (une phrase par paragraphe) en phrases n1..nN pour le film.

  python3 -I voice_split.py <prise.mp3|wav> <racine du projet> [--n N] [--debut 0.3] [--seuil -42] [--min 0.22] [--dry]

Ce que fait le script :
- normalise la prise à -16 LUFS intégrés (gain, puis limiteur doux si les crêtes dépassent -1,5 dBTP) ;
- coupe aux N-1 plus longs silences -> assets/voice/n1..nN.wav (48 kHz mono 16 bits) ;
- repère les pauses à l'intérieur de chaque phrase (ex. « Décris-le à Maurice : | l'IA crée… ») ;
- dessine assets/voice/timing.png (forme d'onde, coupes en rouge, repères en bleu) pour vérifier.

Deux modes :
- première prise (pas encore d'assets/voice/ecriture.json, --n obligatoire) : la prise devient la voix
  « d'écriture ». ecriture.json reçoit débuts, durées et pauses de chaque phrase. Le premier début est --debut.
  Entre deux phrases, le silence naturel est gardé, borné à 0,45–1,0 s.
  timing.json reçoit la même chose : le recalage est neutre. On écrit le film sur ces instants.
- prises suivantes (ecriture.json existe) : timing.json associe chaque pause de la nouvelle prise à celle
  de l'écriture la plus proche (position relative dans la phrase), et garde entre les phrases les mêmes silences
  qu'à l'écriture. engine.mjs recale alors tout le film sur la nouvelle voix (warp), sans rien réécrire.
"""
import json
import os
import re
import subprocess
import sys

SR = 48000
TARGET_LUFS = -16.0
MAX_TP = -1.5


def run(args):
    return subprocess.run(args, capture_output=True, text=True, check=True)


def arg(name, default=None, cast=str):
    if name in sys.argv:
        return cast(sys.argv[sys.argv.index(name) + 1])
    return default


def ebur128(path):
    out = run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
    i = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', out)[-1])
    tp = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', out)[-1])
    return i, tp


def duration(path):
    return float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path]).stdout.strip())


def silences(path, noise_db, min_d):
    out = run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', f'silencedetect=noise={noise_db}dB:d={min_d}', '-f', 'null', '-']).stderr
    starts = [float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', out)]
    ends = [float(x) for x in re.findall(r'silence_end: (-?[\d.]+)', out)]
    dur = duration(path)
    if len(ends) < len(starts):
        ends.append(dur)
    return [(max(0.0, a), b) for a, b in zip(starts, ends)], dur


def main():
    src, root = sys.argv[1], sys.argv[2]
    dry = '--dry' in sys.argv
    vdir = os.path.join(root, 'assets', 'voice')
    tmp = os.path.join(root, 'prep', '_voice_tmp')
    os.makedirs(tmp, exist_ok=True)
    os.makedirs(vdir, exist_ok=True)
    ecr_path = os.path.join(vdir, 'ecriture.json')
    ecr = json.load(open(ecr_path)) if os.path.exists(ecr_path) else None
    if ecr:
        NAMES = list(ecr['lines'])
        VO = {n: ecr['lines'][n]['start'] for n in NAMES}
        VO_DUR = {n: ecr['lines'][n]['dur'] for n in NAMES}
        AUTH_MARKS = {n: [tuple(m) for m in ecr['lines'][n].get('marks', [])] for n in NAMES}
        print(f'voix d’écriture : {ecr_path} ({len(NAMES)} phrases) -> recalage')
    else:
        n = arg('--n', None, int)
        if not n:
            sys.exit('première prise : préciser le nombre de phrases avec --n N (ou créer assets/voice/ecriture.json)')
        NAMES = [f'n{i + 1}' for i in range(n)]
        print(f'première prise : elle devient la voix d’écriture ({n} phrases)')

    # 1 · mono 48 kHz, puis gain vers -16 LUFS (crête vraie bornée)
    mono = os.path.join(tmp, 'take-mono.wav')
    run(['ffmpeg', '-y', '-hide_banner', '-i', src, '-ac', '1', '-ar', str(SR), '-c:a', 'pcm_s24le', mono])
    i0, tp0 = ebur128(mono)
    norm = os.path.join(tmp, 'take-norm.wav')
    # Gain vers la cible ; si les crêtes dépassent, un limiteur doux les rabote (quelques dB au plus sur une voix).
    gain, lim = TARGET_LUFS - i0, 10 ** ((MAX_TP - 0.6) / 20)
    for _ in range(3):
        af = f'volume={gain:.2f}dB'
        if tp0 + gain > MAX_TP:
            af += f',alimiter=limit={lim:.4f}:attack=4:release=80:level=0'
        run(['ffmpeg', '-y', '-hide_banner', '-i', mono, '-af', af, '-c:a', 'pcm_s24le', norm])
        i1, tp1 = ebur128(norm)
        if abs(i1 - TARGET_LUFS) < 0.3:
            break
        gain += TARGET_LUFS - i1
    print(f'prise : {i0:.1f} LUFS, crête {tp0:.1f} dBTP -> gain {gain:+.1f} dB{" + limiteur" if "alimiter" in af else ""} -> {i1:.1f} LUFS, crête {tp1:.1f} dBTP')

    # 2 · phrases : on coupe aux N-1 plus longs silences intérieurs
    sil, total = silences(norm, arg('--seuil', -42, float), arg('--min', 0.22, float))
    inner = [(a, b) for a, b in sil if a > 0.05 and b < total - 0.05]
    lead = next((b for a, b in sil if a <= 0.05), 0.0)
    tail = next((a for a, b in sil if b >= total - 0.05), total)
    if len(inner) < len(NAMES) - 1:
        sys.exit(f'seulement {len(inner)} silences assez longs entre les phrases (il en faut {len(NAMES) - 1}) : {inner}\n'
                 '-> régénérer la prise (une phrase par paragraphe), ou baisser --min / remonter --seuil')
    cuts = sorted(sorted(inner, key=lambda s: s[1] - s[0], reverse=True)[:len(NAMES) - 1])
    bounds = []
    prev_end = lead
    for a, b in cuts + [(tail, total)]:
        bounds.append((prev_end, a))
        prev_end = b
    print('silences gardés entre phrases :', ', '.join(f'{b - a:.2f}s' for a, b in cuts))

    lines = {}
    t_film = VO[NAMES[0]] if ecr else arg('--debut', 0.3, float)
    for idx, (name, (s0, e0)) in enumerate(zip(NAMES, bounds)):
        start = max(0.0, s0 - 0.04)
        end = min(total, e0 + 0.10)
        dur = end - start
        out = os.path.join(tmp if dry else vdir, f'{name}.wav')
        run(['ffmpeg', '-y', '-hide_banner', '-ss', f'{start:.4f}', '-t', f'{dur:.4f}', '-i', norm,
             '-af', f'afade=t=in:d=0.01,afade=t=out:st={max(0.0, dur - 0.06):.4f}:d=0.06', '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_s16le', out])
        dur = duration(out)

        # 3 · pauses internes
        psil, _ = silences(out, -38, 0.04)
        pauses = [(a, b) for a, b in psil if a > 0.08 and b < dur - 0.08]
        marks = []
        if ecr:
            # repères appariés à ceux de la voix d'écriture (position relative la plus proche, les pauses larges d'abord)
            used = set()
            last = 0.0
            for (pa, pb) in AUTH_MARKS[name]:
                rel = (pa + pb) / 2 / VO_DUR[name]
                cands = [(abs((a + b) / 2 / dur - rel) - 0.6 * min(b - a, 0.4), j, a, b) for j, (a, b) in enumerate(pauses)
                         if j not in used and a > last and abs((a + b) / 2 / dur - rel) < 0.18]
                if not cands:
                    print(f'  {name} : pas de pause trouvée pour le repère {pa:.2f}–{pb:.2f} (linéaire à la place)')
                    continue
                _, j, a, b = min(cands)
                used.add(j)
                last = b
                marks += [[pa, round(a, 3)], [pb, round(b, 3)]]
        else:
            # première prise : ses propres pauses de 0,1 s ou plus (ponctuation, respirations) deviennent les repères d'écriture (recalage neutre)
            for a, b in pauses:
                if b - a >= 0.1:
                    marks += [[round(a, 3), round(a, 3)], [round(b, 3), round(b, 3)]]
        lines[name] = {'start': round(t_film, 3), 'dur': round(dur, 3), 'marks': marks, 'src': [round(start, 3), round(end, 3)]}
        if idx < len(NAMES) - 1:
            nxt = NAMES[idx + 1]
            if ecr:
                gap = VO[nxt] - (VO[name] + VO_DUR[name])  # même silence qu'à l'écriture
            else:
                gap = min(1.0, max(0.45, bounds[idx + 1][0] - e0))  # silence naturel de la prise, borné
            t_film += dur + gap
        print(f"  {name} : {(VO_DUR[name] if ecr else dur):.2f}s -> {dur:.2f}s, début film {lines[name]['start']:.2f}, repères {[m[1] for m in marks]}")

    last = NAMES[-1]
    end_new = lines[last]['start'] + lines[last]['dur']
    if ecr:
        end_old = VO[last] + VO_DUR[last]
        print(f'fin de la dernière phrase : {end_old:.2f} s (écriture) -> {end_new:.2f} s ; le film s’allonge de {end_new - end_old:+.2f} s')
    else:
        print(f'fin de la dernière phrase : {end_new:.2f} s (prévoir ~5 s de plus pour le carton final)')
    if not dry:
        timing = {'source': os.path.basename(src), 'lufs': round(i1, 1), 'lines': lines}
        with open(os.path.join(vdir, 'timing.json'), 'w') as f:
            json.dump(timing, f, indent=1, ensure_ascii=False)
        if not ecr:
            ecriture = {'source': os.path.basename(src), 'lines': {n: {'start': L['start'], 'dur': L['dur'], 'marks': [[L['marks'][i][0], L['marks'][i + 1][0]] for i in range(0, len(L['marks']), 2)]} for n, L in lines.items()}}
            with open(ecr_path, 'w') as f:
                json.dump(ecriture, f, indent=1, ensure_ascii=False)
            print('écrit :', ecr_path)

    # 4 · image de contrôle : forme d'onde, coupes (rouge), repères (bleu)
    png = os.path.join(tmp if dry else vdir, 'timing.png')
    W = 2400
    draws = []
    for name in NAMES:
        L = lines[name]
        for x, col in [(L['src'][0], 'red'), (L['src'][1], 'red')] + [(L['src'][0] + m[1], 'blue') for m in L['marks']]:
            px = int(x / total * W)
            draws.append(f"drawbox=x={px}:y=0:w=2:h=300:color={col}@0.9:t=fill")
    run(['ffmpeg', '-y', '-hide_banner', '-i', norm, '-filter_complex',
         f"color=c=white:s={W}x300[bg];[0:a]showwavespic=s={W}x300:colors=0x2B1B2E[w];[bg][w]overlay=format=auto,format=rgb24,{','.join(draws)}",
         '-frames:v', '1', png])
    print('contrôle :', png)


if __name__ == '__main__':
    main()

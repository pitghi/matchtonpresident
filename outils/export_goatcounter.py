"""Export des statistiques GoatCounter de Match ton président (30 derniers jours).

Lit l'API en lecture seule (https://matchtonpresident.goatcounter.com/api/v0/stats/hits)
et écrit un JSON {rows, meta} : une ligne par jour et par chemin ou événement.
La clé d'API n'est pas dans ce fichier : le proxy de la session l'ajoute.
Usage : python3 -I outils/export_goatcounter.py <sortie.json> [jours]
"""
import json, sys, time, datetime, urllib.request, urllib.error, urllib.parse

API = "https://matchtonpresident.goatcounter.com/api/v0/stats/hits"
out = sys.argv[1]
days = int(sys.argv[2]) if len(sys.argv) > 2 else 30
today = datetime.datetime.now(datetime.timezone.utc).date()
start = today - datetime.timedelta(days=days - 1)
end = today + datetime.timedelta(days=1)  # l'API exclut le jour de fin : on va jusqu'à demain pour inclure aujourd'hui

def get(params, essais=4):
    url = API + "?" + urllib.parse.urlencode(params, doseq=True)
    req = urllib.request.Request(url, headers={"Content-Type": "application/json"})
    for i in range(essais):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError) as e:
            # L'API renvoie parfois un 404 passager : on réessaie avant d'abandonner.
            code = getattr(e, "code", None)
            if i == essais - 1 or (code is not None and code not in (404, 429) and code < 500):
                raise
            print(f"Essai {i + 1} échoué ({e}), nouvel essai dans {5 * (i + 1)} s", file=sys.stderr)
            time.sleep(5 * (i + 1))

hits, seen = [], []
while True:
    p = {"start": start.isoformat(), "end": end.isoformat(), "daily": "true", "limit": 100}
    if seen:
        p["exclude_paths"] = seen
    d = get(p)
    hits += d.get("hits", [])
    seen = [h["path_id"] for h in hits]
    if not d.get("more"):
        break

rows = []
for h in hits:
    for s in h.get("stats", []):
        n = s.get("daily", 0)
        if n:
            rows.append({"jour": s["day"], "chemin": h["path"], "titre": h.get("title", ""),
                         "evenement": bool(h.get("event")), "nombre": n})
rows.sort(key=lambda r: (r["jour"], r["chemin"]))
code = open(__file__, encoding="utf-8").read()
json.dump({"rows": rows, "meta": [
    {"label": "export_goatcounter.py", "value": code, "type": "code", "lang": "python"},
    {"label": "Période", "value": f"{start.isoformat()} au {today.isoformat()} (UTC)"},
    {"label": "Source", "value": "API GoatCounter, compte matchtonpresident (lecture seule)"},
]}, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print(len(hits), "chemins,", len(rows), "lignes")

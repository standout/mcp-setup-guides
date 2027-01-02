import json
import sys
sys.path.insert(0, "examples")
from guide import render_guide

fixture = json.load(sys.stdin)
result = []
for template, values in fixture:
    try:
        result.append(render_guide(template, values))
    except (ValueError, KeyError):
        result.append(None)
print(json.dumps(result))

import os
from guide import GuideCache

cache = GuideCache()
for second, source, expected in json.loads(os.environ["CACHE_CASES"]):
    def load():
        if source is None:
            raise ValueError("Offline")
        return source
    assert cache.get(load, lambda: second) == expected, second

mod guide;
use std::collections::HashMap;
use std::io::{self, Read};

fn main() {
    let mut cache = guide::GuideCache::default();
    let start = std::time::Instant::now();
    let cases: Vec<(u64, Option<String>, Option<String>)> =
        serde_json::from_str(&std::env::var("CACHE_CASES").unwrap()).unwrap();
    for (second, source, expected) in cases {
        let now = start + std::time::Duration::from_secs(second);
        assert_eq!(cache.get(|| now, || source.ok_or("Offline".into())), expected);
    }
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).unwrap();
    let cases: Vec<(String, HashMap<String, String>)> = serde_json::from_str(&input).unwrap();
    let results: Vec<_> = cases.iter().map(|(template, values)| {
        let values = values.iter().map(|(k, v)| (k.as_str(), v.as_str())).collect();
        guide::render_guide(template, &values).ok()
    }).collect();
    println!("{}", serde_json::to_string(&results).unwrap());
}

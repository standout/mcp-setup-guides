require_relative "../examples/guide"

puts JSON.generate(JSON.parse(STDIN.read).map do |template, values|
  begin
    render_guide(template, values)
  rescue ArgumentError, URI::InvalidURIError, KeyError
    nil
  end
end)

cache = GuideCache.new
JSON.parse(ENV.fetch("CACHE_CASES")).each do |second, source, expected|
  actual = cache.get(-> { second }) { source || raise("Offline") }
  raise "Cache mismatch at #{second}" unless actual == expected
end

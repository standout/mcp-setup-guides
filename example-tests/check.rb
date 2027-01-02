require_relative "../examples/guide"

puts JSON.generate(JSON.parse(STDIN.read).map do |template, values|
  begin
    render_guide(template, values)
  rescue ArgumentError, URI::InvalidURIError, KeyError
    nil
  end
end)

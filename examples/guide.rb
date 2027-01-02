# Ruby 3.2+: gem install redcarpet nokogiri sanitize
require "json"
require "net/http"
require "uri"
require "redcarpet"
require "nokogiri"
require "sanitize"

TEMPLATE_URL = "https://standout.github.io/mcp-setup-guides/v1/en/cursor.md"
MARKER = /\{\{(product_name|service_name|app_url|mcp_url)\}\}/
PLACEHOLDER = "https://guide-placeholder.invalid/app-url"

def render_guide(template, values)
  %w[product_name service_name app_url mcp_url].each do |key|
    value = values.fetch(key)
    is_url = key.end_with?("_url")
    unless !value.empty? && value == value.strip && !value.match?(/[\x00-\x1f\x7f]/) &&
           value.length <= (is_url ? 2048 : 160)
      raise ArgumentError, "Invalid #{key}"
    end
    next unless is_url

    url = URI.parse(value)
    unless value.start_with?("https://") && url.host && !url.host.empty? &&
           (1..65535).cover?(url.port) && url.userinfo.nil? && !value.include?("\\")
      raise ArgumentError, "Invalid URL"
    end
  end

  normalized = template.gsub("]({{app_url}})", "](#{PLACEHOLDER})")
  renderer = Redcarpet::Render::HTML.new(filter_html: true, safe_links_only: true)
  html = Redcarpet::Markdown.new(renderer, fenced_code_blocks: true).render(normalized)
  fragment = Nokogiri::HTML.fragment(html)
  fragment.xpath(".//text()").each do |node|
    json = node.ancestors("code.json, code.language-json").any?
    node.content = node.content.gsub(MARKER) do
      value = values.fetch(Regexp.last_match(1))
      json ? JSON.generate(value)[1...-1] : value
    end
  end
  fragment.css("a[href]").each do |link|
    link["href"] = values.fetch("app_url") if link["href"] == PLACEHOLDER
  end
  Sanitize.fragment(fragment.to_html, Sanitize::Config::RELAXED)
end

if $PROGRAM_NAME == __FILE__
  # Fetch on the server; cache a successful template before rendering.
  uri = URI(TEMPLATE_URL)
  response = Net::HTTP.start(uri.host, uri.port, use_ssl: true,
                             open_timeout: 5, read_timeout: 5) { |http| http.get(uri.request_uri) }
  raise "Guide unavailable" unless response.is_a?(Net::HTTPOK)

  puts render_guide(response.body.force_encoding("UTF-8"), {
    "product_name" => "Example MCP",
    "service_name" => "Example",
    "app_url" => "https://example.com/account",
    "mcp_url" => "https://example.com/mcp"
  })
end

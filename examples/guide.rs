// cargo add pulldown-cmark regex serde_json url ammonia
// cargo add reqwest --features blocking
use pulldown_cmark::{html, CodeBlockKind, Event, Parser, Tag, TagEnd, TextMergeStream};
use regex::Regex;
use std::{collections::HashMap, error::Error, time::Duration};
use url::Url;

const TEMPLATE_URL: &str = "https://standout.github.io/mcp-setup-guides/v1/en/cursor.md";
const PLACEHOLDER: &str = "https://guide-placeholder.invalid/app-url";

pub fn render_guide(template: &str, values: &HashMap<&str, &str>) -> Result<String, Box<dyn Error>> {
    for key in ["product_name", "service_name", "app_url", "mcp_url"] {
        let value = values.get(key).ok_or("Missing value")?;
        let is_url = key.ends_with("_url");
        if value.is_empty() || *value != value.trim() || value.chars().any(|c| c.is_control())
            || value.chars().count() > if is_url { 2048 } else { 160 } {
            return Err("Invalid value".into());
        }
        if is_url {
            let url = Url::parse(value)?;
            if !value.starts_with("https://") || url.host_str().is_none()
                || !url.username().is_empty() || url.password().is_some() || value.contains('\\') {
                return Err("Invalid URL".into());
            }
        }
    }

    let marker = Regex::new(r"\{\{(product_name|service_name|app_url|mcp_url)\}\}")?;
    let replace = |text: &str, json: bool| marker.replace_all(text, |c: &regex::Captures| {
        let value = values[&c[1]];
        if json {
            let escaped = serde_json::to_string(value).unwrap();
            escaped[1..escaped.len() - 1].to_owned()
        } else {
            value.to_owned()
        }
    }).into_owned();

    let normalized = template.replace("]({{app_url}})", &format!("]({PLACEHOLDER})"));
    let mut json = false;
    let events = TextMergeStream::new(Parser::new(&normalized)).map(|event| match event {
        Event::Start(Tag::CodeBlock(ref kind)) => {
            json = matches!(kind, CodeBlockKind::Fenced(lang) if lang.as_ref() == "json");
            event
        }
        Event::End(TagEnd::CodeBlock) => { json = false; event }
        Event::Start(Tag::Link { link_type, dest_url, title, id }) if dest_url.as_ref() == PLACEHOLDER =>
            Event::Start(Tag::Link { link_type, dest_url: values["app_url"].into(), title, id }),
        Event::Text(text) => Event::Text(replace(&text, json).into()),
        Event::Code(text) => Event::Code(replace(&text, false).into()),
        Event::Html(text) | Event::InlineHtml(text) => Event::Text(text),
        other => other,
    });

    let mut output = String::new();
    html::push_html(&mut output, events);
    Ok(ammonia::clean(&output))
}

fn main() -> Result<(), Box<dyn Error>> {
    // Fetch on the server; cache a successful template before rendering.
    let response = reqwest::blocking::Client::builder()
        .timeout(Duration::from_secs(5))
        .redirect(reqwest::redirect::Policy::none())
        .build()?.get(TEMPLATE_URL).send()?;
    if response.status() != reqwest::StatusCode::OK { return Err("Guide unavailable".into()); }
    let template = response.text()?;
    let values = HashMap::from([
        ("product_name", "Example MCP"),
        ("service_name", "Example"),
        ("app_url", "https://example.com/account"),
        ("mcp_url", "https://example.com/mcp"),
    ]);
    println!("{}", render_guide(&template, &values)?);
    Ok(())
}

export async function onRequestPost(context) {
  try {
    // 1. Read prompt sent from index.html
    const { prompt } = await context.request.json();

    // 2. Access secret API key stored safely in Cloudflare Environment Variables
    const API_KEY = context.env.SUNO_API_KEY;

    if (!API_KEY) {
      return new Response(
        JSON.stringify({ error: "Missing SUNO_API_KEY in Cloudflare Environment Variables." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    /* 
       3. Forward request to your Suno/AI Music Service provider.
       (Replace 'https://api.your-suno-provider.com/v1/generate' with your provider's actual URL)
    */
    const apiResponse = await fetch("https://api.your-suno-provider.com/v1/generate", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: prompt || "cosmic lofi ambient beat",
        wait_audio: true
      })
    });

    const data = await apiResponse.json();

    // 4. Return audio URL back to index.html
    return new Response(
      JSON.stringify({ url: data.audio_url || data.url || data[0]?.audio_url }),
      { headers: { "Content-Type": "application/json" } }
    );

  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message || "Failed to generate track." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

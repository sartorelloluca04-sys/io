exports.handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { apiKey, casaImageId, serramentoImageId, prompt } = JSON.parse(event.body);

    if (!apiKey || !casaImageId || !serramentoImageId || !prompt) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing required parameters' })
      };
    }

    const response = await fetch('https://cloud.leonardo.ai/api/rest/v1/generations', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'authorization': `Bearer ${apiKey}`,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        height: 768,
        width: 1024,
        modelId: "aa77f04e-3eec-4034-9c07-d0f619684628",
        prompt: prompt,
        num_images: 1,
        photoReal: true,
        photoRealVersion: "v2",
        alchemy: true,
        presetStyle: "CINEMATIC",
        controlnets: [
          {
            initImageId: serramentoImageId,
            initImageType: "UPLOADED",
            preprocessorId: 67,
            strengthType: "High"
          }
        ],
        init_image_id: casaImageId,
        init_strength: 0.3
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({ error: errorData })
      };
    }

    const data = await response.json();

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(data)
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message })
    };
  }
};

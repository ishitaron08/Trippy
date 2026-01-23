const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const model = "z-ai/glm-4.5-air:free";

const exampleUserPrompt = `Generate Travel Plan for Location: Las Vegas, for 3 days for couple with a cheap budget , Give me a Hotel option list with HotelName , Hotel address , Price, hotel image url , geo coordinates, rating , descriptions and suggest itinerary with placeName, Place Details, Place Image Url , Geo Coordinates, ticket pricing , Time to travel each of the location with each day plan with best time to visit in JSON format
`;

const exampleModelResponse = `\`\`\`json
{
  "Location": "Las Vegas, Nevada",
  "Duration": "3 Days",
  "Budget": "Cheap/Budget-Friendly",
  "Travelers": "Couple",
  "HotelOptionList": [
    {
      "HotelName": "Flamingo Las Vegas Hotel & Casino",
      "HotelAddress": "3555 S Las Vegas Blvd, Las Vegas, NV 89109",
      "Price": "$15 - $45 per night (plus resort fees)",
      "HotelImageUrl": "https://images.trvl-media.com/hotels/1000000/10000/300/265/8660e5b1_z.jpg",
      "GeoCoordinates": { "Latitude": 36.1165, "Longitude": -115.1711 },
      "Rating": "3.5/5",
      "Description": "A historic center-strip hotel known for its iconic pink neon and lush 15nd-acre wildlife habitat."
    }
  ],
  "Itinerary": {
    "Day1": {
      "DailyTheme": "South Strip Icons & Classic Vegas",
      "Schedule": [
        {
          "PlaceName": "Welcome to Fabulous Las Vegas Sign",
          "PlaceDetails": "The most iconic photo spot in Vegas. Free to visit and open 24/7.",
          "PlaceImageUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Welcome_to_Fabulous_Las_Vegas.jpg",
          "GeoCoordinates": { "Latitude": 36.0821, "Longitude": -115.1728 },
          "TicketPricing": "Free",
          "TimeToTravel": "15 mins (by bus/Deuce from Strip)",
          "VisitDuration": "30 mins",
          "BestTimeToVisit": "7:00 AM"
        }
      ]
    }
  }
}
\`\`\``;

export async function GenerateTravelPlan(userPrompt) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": window.location.origin,
      "X-Title": "Trippy Travel Planner",
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "user", content: exampleUserPrompt },
        { role: "assistant", content: exampleModelResponse },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || "API request failed");
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

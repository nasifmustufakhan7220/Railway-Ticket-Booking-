

export const booking = async (docs) => {
  const baseUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL
  const response = await fetch(`${baseUrl}/api/v1/payment/init`,{
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(docs)
  })

  if (!response.ok) {
    throw new Error(`Failed to load trains (${response.status}).`)
  }

  return response.json();
}

// kingdom-api on Deno, for local use. Every route is worker.js, the deployed
// Worker, except /jokes, which reads jokes.json from this folder.
//
// deno run --allow-net --allow-read=jokes.json serve.ts

import worker from "./worker.js"

async function jokes(path: string): Promise<Response> {
  const data = JSON.parse(await Deno.readTextFile("./jokes.json"))
  if (path === "/jokes") return Response.json({ count: data.jokes.length, updated: data.updated, jokes: data.jokes })

  const id = parseInt(path.replace("/jokes/", ""), 10)
  const entry = data.jokes.find((j: { id: number }) => j.id === id)
  return entry ? Response.json(entry) : Response.json({ error: "joke not found", id }, { status: 404 })
}

Deno.serve({ port: 8000 }, (req) => {
  const path = new URL(req.url).pathname
  return path === "/jokes" || path.startsWith("/jokes/") ? jokes(path) : worker.fetch(req)
})

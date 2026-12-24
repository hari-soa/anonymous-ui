import { chooseServer } from "../../utils/chooseServer";

const ALLOWED_PATHS = ["entries", "health", "push/key", "push/subscriptions"];
const FORWARDED_HEADERS = ["content-type", "x-forwarded-for"];

export const config = { api: { bodyParser: false } };

const readBody = async (request) => {
  const chunks = [];

  for await (const chunk of request) chunks.push(chunk);

  return Buffer.concat(chunks);
};

const pickHeaders = (headers) =>
  Object.fromEntries(
    FORWARDED_HEADERS.filter((name) => headers[name]).map((name) => [name, headers[name]]),
  );

const forward = async (request, response) => {
  const path = request.query.path.join("/");

  if (!ALLOWED_PATHS.includes(path)) return response.status(404).json({ message: "Not found" });

  const server = await chooseServer(process.env);
  const queryStart = request.url.indexOf("?");
  const query = queryStart === -1 ? "" : request.url.slice(queryStart);

  try {
    const answer = await fetch(`${server}/${path}${query}`, {
      method: request.method,
      headers: pickHeaders(request.headers),
      body: request.method === "POST" ? await readBody(request) : undefined,
    });

    response.setHeader("Content-Type", answer.headers.get("content-type") || "application/json");
    response.status(answer.status).send(Buffer.from(await answer.arrayBuffer()));
  } catch {
    response.status(502).json({ message: "The journal cannot be reached" });
  }
};

export default forward;

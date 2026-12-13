import { MUTATION_EXAMPLES, REQUEST_BASE_URL } from "./constants";

interface NodeRequest {
  extension: string;
  source: string;
  nql?: string;
  mutation?: string;
}

const RUBY_POC_URL = process.env.REACT_APP_RUBY_POC_URL;

function supportsRubyPoc(action: string, request: NodeRequest): boolean {
  if (request.extension !== "rb" || new TextEncoder().encode(request.source).length > 2048) {
    return false;
  }
  if (action === "generate-ast") {
    return true;
  }
  // Reserve the full NQL grammar and custom Ruby mutation scripts for the
  // existing API. The PoC handles bare node types and bundled edits.
  if (!request.nql || !/^\.[A-Za-z][A-Za-z0-9_]*$/.test(request.nql.trim())) {
    return false;
  }
  return action === "parse-nql" || (
    action === "mutate-code" && !!request.mutation &&
    Object.values(MUTATION_EXAMPLES.ruby).includes(request.mutation.trim())
  );
}

export const requestUrl = (language: string, action: string, request?: NodeRequest): string => {
  if (language === "ruby" && RUBY_POC_URL && request && supportsRubyPoc(action, request)) {
    return new URL(action, RUBY_POC_URL).toString();
  }
  return [REQUEST_BASE_URL[language], action].join("/");
};

import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

/** Keystatic's API: in local mode it reads and writes entries in this repository. */
export const { POST, GET } = makeRouteHandler({ config });

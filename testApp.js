import express from "express";
import createGearHandlers from "./gear/gearHandler.js";
import { describe, it, expect, beforeEach, jest } from "@jest/globals";

const mockDb = {
  none: jest.fn(),
  any: jest.fn(),
  one: jest.fn(),
  oneOrNone: jest.fn(),
};

const app = express();
app.use(express.json());


const { handlePatchGear } = createGearHandlers(mockDb);

app.patch("/gear/:id", handlePatchGear);


const { handlePostGear } = createGearHandlers(mockDb);

app.post("/gear", handlePostGear);

export { app, mockDb };

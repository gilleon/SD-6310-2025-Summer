// app.test.js
import express from "express";
import createGearHandlers from "./gear/gearHandler.js"; // adjust path if needed
import { describe, it, expect, beforeEach, jest } from "@jest/globals";
const mockDb = {
  none: jest.fn(),
  any: jest.fn(),
  one: jest.fn(),
  oneOrNone: jest.fn(),
};

const app = express();
app.use(express.json());

const { handlePatchGear } = createGearHandlers(mockDb); // Inject the mocked DB

app.patch("/gear/:id", handlePatchGear); // Only patch for this test

export { app, mockDb };

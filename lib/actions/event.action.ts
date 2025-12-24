"use server";

import { Event } from "@/database";
import connectToDatabase from "../mongodb";
import type { EventDocument } from "@/database";

export const getSimilarEventsBySlug = async (
  slug: string
): Promise<EventDocument[]> => {
  try {
    await connectToDatabase();

    const event = await Event.findOne({ slug });
    if (!event) return [];

    return (await Event.find({
      _id: { $ne: event._id },
      tags: { $in: event.tags },
    }).lean()) as unknown as EventDocument[];
  } catch (error) {
    console.error("Failed to get similar events by slug", error);
    return [];
  }
};

"use server";

import { Booking } from "@/database";
import connectToDatabase from "../mongodb";
export const createBooking = async ({
  eventId,
  slug,
  email,
}: {
  eventId: string;
  slug: string;
  email: string;
}) => {
  try {
    await connectToDatabase();
    const booking = await Booking.create({ eventId, slug, email });
    const recentlyBooking = await Booking.findOne({ eventId }).lean();
    return { success: true };
  } catch (error) {
    return { success: false };
  }
};

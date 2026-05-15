import { prisma } from "@/utils/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { customerId, restaurantId, date } = await req.json();

  const booking = await prisma.booking.create({
    data: {
      customerId,
      restaurantId,
      date: new Date(date),
      status: "PENDING",
    },
  });

  return NextResponse.json(booking);
}

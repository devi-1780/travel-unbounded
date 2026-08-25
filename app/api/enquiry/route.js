import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';

const HOTEL_CATEGORIES = ['Standard', 'Deluxe', 'Luxury'];

// Basic server-side validation. Never trust the client.
function validateEnquiry(body) {
  const errors = {};

  if (!body.fullName || typeof body.fullName !== 'string' || body.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required.';
  }

  if (!body.countryCode || typeof body.countryCode !== 'string') {
    errors.countryCode = 'Country code is required.';
  }

  if (!body.contactNumber || !/^[0-9]{6,14}$/.test(String(body.contactNumber).trim())) {
    errors.contactNumber = 'A valid contact number is required.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!body.email || !emailRegex.test(body.email)) {
    errors.email = 'A valid email address is required.';
  }

  if (!body.dateOfTravel) {
    errors.dateOfTravel = 'Date of travel is required.';
  } else {
    const travelDate = new Date(body.dateOfTravel);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(travelDate.getTime()) || travelDate < today) {
      errors.dateOfTravel = 'Date of travel must be a valid future date.';
    }
  }

  const numberOfPeople = Number(body.numberOfPeople);
  if (!Number.isInteger(numberOfPeople) || numberOfPeople < 1) {
    errors.numberOfPeople = 'Number of people must be at least 1.';
  }

  if (!body.hotelCategory || !HOTEL_CATEGORIES.includes(body.hotelCategory)) {
    errors.hotelCategory = 'Please select a valid hotel category.';
  }

  const numberOfChildren = body.numberOfChildren === '' || body.numberOfChildren === undefined
    ? 0
    : Number(body.numberOfChildren);
  if (!Number.isInteger(numberOfChildren) || numberOfChildren < 0) {
    errors.numberOfChildren = 'Number of children cannot be negative.';
  }

  return { errors, numberOfPeople, numberOfChildren };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid JSON payload.' },
      { status: 400 }
    );
  }

  const { errors, numberOfPeople, numberOfChildren } = validateEnquiry(body);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { success: false, message: 'Validation failed.', errors },
      { status: 400 }
    );
  }

  const enquiry = {
    fullName: body.fullName.trim(),
    countryCode: body.countryCode.trim(),
    contactNumber: String(body.contactNumber).trim(),
    email: body.email.trim().toLowerCase(),
    dateOfTravel: new Date(body.dateOfTravel),
    numberOfPeople,
    hotelCategory: body.hotelCategory,
    numberOfChildren,
    destinationInterest: body.destinationInterest || null,
    createdAt: new Date(),
  };

  try {
    const db = await getDb();
    const result = await db.collection('enquiries').insertOne(enquiry);

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Our travel expert will contact you within 24 hours.',
        id: result.insertedId,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Failed to save enquiry:', err);
    return NextResponse.json(
      { success: false, message: 'Something went wrong while saving your enquiry. Please try again.' },
      { status: 500 }
    );
  }
}

// Bonus (optional): list all enquiries — could power a simple /admin page.
export async function GET() {
  try {
    const db = await getDb();
    const enquiries = await db
      .collection('enquiries')
      .find({})
      .sort({ createdAt: -1 })
      .limit(200)
      .toArray();

    return NextResponse.json({ success: true, data: enquiries }, { status: 200 });
  } catch (err) {
    console.error('Failed to fetch enquiries:', err);
    return NextResponse.json(
      { success: false, message: 'Could not fetch enquiries.' },
      { status: 500 }
    );
  }
}

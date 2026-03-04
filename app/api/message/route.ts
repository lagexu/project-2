import { NextResponse } from 'next/server';

const messages = [
    { id: 1, text: 'Hello World from backend' }, 
  { id: 2, text: 'Hello from server!' },
  { id: 3, text: 'This is a simple fullstack app.' },
];

export async function GET() {

  return NextResponse.json(messages);
}
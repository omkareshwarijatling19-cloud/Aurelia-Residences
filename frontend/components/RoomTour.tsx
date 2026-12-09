
"use client";

import { useState, useRef } from "react";

export default function RoomTour() {
  const [room, setRoom] = useState("Living Room");
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const previousX = useRef(0);

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    previousX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;

    const difference = e.clientX - previousX.current;
    setRotation((value) => value + difference * 0.5);
    previousX.current = e.clientX;
  };

  const stopDrag = () => setDragging(false);

  return (
    <section className="w-full rounded-2xl border border-white/20 bg-black/80 p-5 text-white">
      <h2 className="mb-2 text-2xl font-bold">
        Explore Your Space
      </h2>

      <p className="mb-4 text-sm text-gray-400">
        Drag the room to explore the interior.
      </p>

      <div className="mb-4 flex gap-3">
        {["Living Room", "Bedroom"].map((name) => (
          <button
            key={name}
            onClick={() => {
              setRoom(name);
              setRotation(0);
            }}
            className={`rounded-lg px-4 py-2 text-sm ${
              room === name
                ? "bg-yellow-600 text-white"
                : "bg-white/10 text-gray-300"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        className="relative h-72 cursor-grab overflow-hidden rounded-xl active:cursor-grabbing"
        style={{
          perspective: "900px",
          background:
            "linear-gradient(to bottom, #a9b8c2 0%, #e3d5bd 65%, #795d45 66%, #493528 100%)",
          touchAction: "pan-y",
        }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center gap-12 transition-none"
          style={{
            transform: `rotateY(${rotation}deg)`,
          }}
        >
          <div className="h-36 w-44 rounded-lg border-8 border-amber-900 bg-sky-200 shadow-2xl">
            <div className="h-full w-1/2 border-r-4 border-amber-900" />
          </div>

          <div className="flex h-24 w-64 items-center justify-center rounded-2xl border-b-8 border-amber-950 bg-amber-800 text-xl font-bold text-white shadow-2xl">
            {room === "Living Room" ? "Luxury Sofa" : "Premium Bed"}
          </div>

          <div className="h-32 w-20 rounded-t-full bg-green-800 shadow-xl" />
        </div>

        <div className="absolute bottom-3 left-3 rounded-lg bg-black/60 px-3 py-2 text-xs text-white">
          {room} · Drag to explore
        </div>
      </div>
    </section>
  );
}

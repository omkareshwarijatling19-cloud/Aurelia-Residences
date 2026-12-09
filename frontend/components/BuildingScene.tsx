
"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { div } from "three/src/nodes/tsl/TSLBase.js";

function Tower({
  position,
  height,
  selectedFloor,
  onSelectFloor,
}: {
  position: [number, number, number];
  height: number;
  selectedFloor: number;
  onSelectFloor: (floor: number) => void;
}) {
  const floors = 12;

  return (
    <group position={position}>
      {Array.from({ length: floors }).map((_, floor) => (
        <group key={floor}>
          <mesh
            position={[0, (floor + 0.5) * (height / floors), 0]}
            onClick={(event) => {
              event.stopPropagation();
              onSelectFloor(floor + 1);
            }}
          >
            <boxGeometry args={[2.2, height / floors, 1.8]} />
            <meshStandardMaterial
              color={
                selectedFloor === floor + 1
                  ? "#d5ad68"
                  : "#d8cbb7"
              }
              roughness={0.35}
            />
          </mesh>

          {Array.from({ length: 4 }).map((_, col) => (
            <mesh
              key={col}
              position={[
                -0.78 + col * 0.52,
                (floor + 0.5) * (height / floors),
                0.91,
              ]}
            >
              <boxGeometry args={[0.36, 0.43, 0.035]} />
              <meshStandardMaterial
                color="#28465a"
                metalness={0.65}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Landscape() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]}>
      <planeGeometry args={[30, 25]} />
      <meshStandardMaterial color="#344c3c" />
    </mesh>
  );
}

export default function BuildingScene() {
  const [selectedFloor, setSelectedFloor] = useState(1);
  const [selectedApartment, setSelectedApartment] = useState<string | null>(null);
  const apartments = [
  {
    id: "A-101",
    type: "3 Bed Corner",
    area: "1850 sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    available: true,
  },
  {
    id: "A-102",
    type: "2 Bed Premium",
    area: "1450 sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    available: true,
  },
  {
    id: "A-103",
    type: "3 Bed Luxury",
    area: "1950 sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    available: false,
  },
];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#111b20]">
      <Canvas camera={{ position: [13, 10, 17], fov: 38 }}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[8, 14, 8]} intensity={3} />

        <Landscape />

        <Tower
          position={[-2.1, 0, 0]}
          height={10}
          selectedFloor={selectedFloor}
          onSelectFloor={setSelectedFloor}
        />

        <Tower
          position={[2.1, 0, -1.5]}
          height={8}
          selectedFloor={selectedFloor}
          onSelectFloor={setSelectedFloor}
        />

        <OrbitControls
          makeDefault
          enableRotate
          enableZoom
          enablePan={false}
          minDistance={10}
          maxDistance={28}
        />
      </Canvas>

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-8">
        <h1 className="text-3xl tracking-[0.3em] text-[#d9bd91]">
          AURELIA
        </h1>

        <div className="mt-4 rounded-lg bg-[#e8dfcf] p-2 text-gray-900">
  <div className="grid grid-cols-2 gap-1">
    <div className="flex h-24 items-center justify-center border-2 border-gray-700 bg-[#d9c4a3] text-sm font-bold">
      Living Room
    </div>

    <div className="flex h-24 items-center justify-center border-2 border-gray-700 bg-[#c5d5c0] text-sm font-bold">
      Kitchen
    </div>

    <div className="flex h-20 items-center justify-center border-2 border-gray-700 bg-[#d9c4a3] text-sm font-bold">
      Bedroom 1
    </div>

    <div className="flex h-20 items-center justify-center border-2 border-gray-700 bg-[#d9c4a3] text-sm font-bold">
      Bedroom 2
    </div>

    <div className="flex h-20 items-center justify-center border-2 border-gray-700 bg-[#d9c4a3] text-sm font-bold">
      Bedroom 3
    </div>

    <div className="flex h-20 items-center justify-center border-2 border-gray-700 bg-[#c5d5c0] text-sm font-bold">
      Bathrooms
    </div>

    <div className="col-span-2 flex h-12 items-center justify-center border-2 border-gray-700 bg-[#b7c9d5] text-sm font-bold">
      Balconies
    </div>
  </div>
</div>
          <p className="mb-3 text-sm tracking-widest text-[#d9bd91]">
            EXPLORE YOUR RESIDENCE
          </p>

          <h2 className="mb-4 text-2xl">
            Level {selectedFloor}
          </h2>
          {selectedApartment && (
  <div className="mt-4 rounded-xl border border-yellow-400/50 bg-white/10 p-4">
    <h3 className="text-lg font-bold text-yellow-400">
      Apartment {selectedApartment}
    </h3>

    <p className="mt-2 text-sm text-gray-300">
      Explore your luxury apartment layout.
    </p>

    <div className="mt-4 grid grid-cols-2 gap-2 text-center text-sm">
      <div className="rounded bg-white/10 p-3">Living Room</div>
      <div className="rounded bg-white/10 p-3">Kitchen</div>
      <div className="rounded bg-white/10 p-3">Bedroom 1</div>
      <div className="rounded bg-white/10 p-3">Bedroom 2</div>
      <div className="rounded bg-white/10 p-3">Bedroom 3</div>
      <div className="rounded bg-white/10 p-3">Bathrooms</div>
      <div className="col-span-2 rounded bg-white/10 p-3">Balconies</div>
    </div>
  </div>
)}

<div className="mb-4 space-y-3">
  {apartments.map((apartment) => (
    <div
      key={apartment.id}
      className="rounded-lg border border-white/20 p-3"
    >
      <div className="flex justify-between">
        <h3 className="font-semibold">
          {apartment.type}
        </h3>

        <span
          className={
            apartment.available
              ? "text-green-400 text-xs"
              : "text-red-400 text-xs"
          }
        >
          {apartment.available ? "Available" : "Sold"}
        </span>
      </div>

      <p className="mt-2 text-sm text-gray-300">
        {apartment.area}
      </p>

      <p className="mt-1 text-xs text-gray-400">
        {apartment.bedrooms} Bedrooms ·
        {apartment.bathrooms} Bathrooms ·
        {apartment.balconies} Balconies
      </p>
    </div>
  ))}
</div>


          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 12 }, (_, i) => (
              <button
                key={i}
                onClick={() => setSelectedFloor(i + 1)}
                className={`rounded border p-2 text-sm ${
                  selectedFloor === i + 1
                    ? "border-[#d9bd91] bg-[#d9bd91] text-black"
                    : "border-white/30 hover:bg-white/20"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() =>
              alert(`Floor plan for Level ${selectedFloor} coming next!`)
            }
            className="mt-5 w-full bg-[#d9bd91] p-3 text-sm font-semibold text-black"
          >
            VIEW FLOOR PLAN →
          </button>
        </div>
      </div>

        
  );
}

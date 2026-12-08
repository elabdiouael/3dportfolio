'use client';

import { Ceiling } from '@/scene/Room/Ceiling';
import { CenterDesk } from '@/scene/Room/CenterDesk';
import { Floor } from '@/scene/Room/Floor';
import { Walls } from '@/scene/Room/Walls';

export function GalleryRoom() {
  return (
    <group>
      <Floor />
      <Walls />
      <Ceiling />
      <CenterDesk />
    </group>
  );
}

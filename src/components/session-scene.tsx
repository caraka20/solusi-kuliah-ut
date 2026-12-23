"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import type { TutonSession } from "@/data/sessions";

const colors = {
  navy: "#143573",
  ink: "#0a1a3c",
  mist: "#c9dcfa",
  sun: "#ffd23f",
  white: "#ffffff",
  blue: "#3a70cb",
  pale: "#e2ecfb",
};

const { damp } = THREE.MathUtils;

type SceneProps = {
  sessions: readonly TutonSession[];
  selected: number;
  focused: number | null;
  onSelect: (sessionNumber: number) => void;
  active: boolean;
  onReady: () => void;
};

function createLabelTexture(session: TutonSession, color: string) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");

  if (context) {
    const family = getComputedStyle(document.body).fontFamily;

    context.fillStyle = color;
    context.textAlign = "left";
    context.textBaseline = "alphabetic";
    context.font = `800 138px ${family}`;
    context.fillText(String(session.number), 26, 136);
    context.font = `700 46px ${family}`;
    context.fillText(
      session.kind === "tugas" ? "Tugas" : "Diskusi",
      28,
      222,
    );
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  return texture;
}

function SessionKey({
  session,
  index,
  selected,
  focused,
  onSelect,
}: {
  session: TutonSession;
  index: number;
  selected: boolean;
  focused: boolean;
  onSelect: (sessionNumber: number) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.MeshStandardMaterial>(null);
  const born = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);

  const geometry = useMemo(
    () => new RoundedBoxGeometry(1.02, 0.56, 1.02, 5, 0.15),
    [],
  );
  const darkLabel = useMemo(
    () => createLabelTexture(session, colors.ink),
    [session],
  );
  const lightLabel = useMemo(
    () => createLabelTexture(session, colors.white),
    [session],
  );
  const targetColor = useMemo(
    () =>
      new THREE.Color(
        selected
          ? colors.ink
          : session.kind === "tugas"
            ? colors.sun
            : colors.mist,
      ),
    [selected, session.kind],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      darkLabel.dispose();
      lightLabel.dispose();
    },
    [geometry, darkLabel, lightLabel],
  );

  useFrame(({ clock }, delta) => {
    if (!group.current || !material.current) {
      return;
    }

    const step = Math.min(delta, 0.05);
    born.current ??= clock.elapsedTime;

    const landed = clock.elapsedTime - born.current > 0.1 + index * 0.07;
    const rest = selected ? 0.33 : hovered || focused ? 0.7 : 0.55;

    group.current.position.y = landed
      ? damp(group.current.position.y, rest, 11, step)
      : 4.5;
    group.current.visible = landed;
    material.current.color.lerp(targetColor, 1 - Math.exp(-12 * step));
  });

  const column = index % 4;
  const row = Math.floor(index / 4);

  return (
    <group
      ref={group}
      position={[(column - 1.5) * 1.16, 4.5, (row - 0.5) * 1.16]}
      visible={false}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(session.number);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "";
      }}
    >
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          ref={material}
          color={session.kind === "tugas" ? colors.sun : colors.mist}
          roughness={0.42}
        />
      </mesh>
      <mesh position={[0, 0.284, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.86, 0.86]} />
        <meshBasicMaterial
          map={selected ? lightLabel : darkLabel}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Book({
  y,
  color,
  rotation,
  width = 2,
}: {
  y: number;
  color: string;
  rotation: number;
  width?: number;
}) {
  const cover = useMemo(
    () => new RoundedBoxGeometry(width, 0.06, 1.42, 2, 0.03),
    [width],
  );

  useEffect(() => () => cover.dispose(), [cover]);

  return (
    <group position={[0, y, 0]} rotation={[0, rotation, 0]}>
      <mesh geometry={cover} position={[0, 0.17, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
      <mesh geometry={cover} position={[0, -0.17, 0]} castShadow>
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
      <mesh position={[0.03, 0, 0]} castShadow>
        <boxGeometry args={[width - 0.12, 0.3, 1.3]} />
        <meshStandardMaterial color="#fffaf0" roughness={0.9} />
      </mesh>
      <mesh position={[-width / 2 + 0.04, 0, 0]} castShadow>
        <boxGeometry args={[0.08, 0.36, 1.42]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
    </group>
  );
}

function GraduationCap({ selected }: { selected: number }) {
  const group = useRef<THREE.Group>(null);
  const tassel = useRef<THREE.Group>(null);
  const hop = useRef(0);

  useEffect(() => {
    hop.current = 1;
  }, [selected]);

  useFrame(({ clock }, delta) => {
    if (!group.current || !tassel.current) {
      return;
    }

    const time = clock.elapsedTime;
    hop.current = damp(hop.current, 0, 3.2, Math.min(delta, 0.05));

    const lift = Math.sin(hop.current * Math.PI) * 0.75;

    group.current.position.y = 1.95 + Math.sin(time * 1.3) * 0.07 + lift;
    group.current.rotation.y = 0.5 + Math.sin(time * 0.6) * 0.1 + lift * 0.8;
    group.current.rotation.z = -0.1 + Math.sin(time * 0.9) * 0.03;
    tassel.current.rotation.x = Math.sin(time * 1.9) * 0.14 + lift * 0.7;
    tassel.current.rotation.z = Math.cos(time * 1.5) * 0.1;
  });

  return (
    <group ref={group} position={[0, 1.95, 0]}>
      <mesh position={[0, -0.24, 0]} castShadow>
        <cylinderGeometry args={[0.56, 0.62, 0.46, 40]} />
        <meshStandardMaterial color="#0f2754" roughness={0.7} />
      </mesh>
      <mesh rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.62, 0.08, 1.62]} />
        <meshStandardMaterial color={colors.ink} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.07, 0]} castShadow>
        <sphereGeometry args={[0.08, 20, 14]} />
        <meshStandardMaterial color={colors.sun} roughness={0.4} />
      </mesh>
      <mesh position={[0.52, 0.055, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, 1.04, 10]} />
        <meshStandardMaterial color={colors.sun} roughness={0.5} />
      </mesh>
      <group ref={tassel} position={[1.04, 0.05, 0.02]}>
        <mesh position={[0, -0.24, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.48, 10]} />
          <meshStandardMaterial color={colors.sun} roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.12, 0.34, 16]} />
          <meshStandardMaterial color={colors.sun} roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function ChatBubble({ selected }: { selected: number }) {
  const group = useRef<THREE.Group>(null);
  const dots = useRef<THREE.Group>(null);
  const pulse = useRef(0);

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const width = 0.92;
    const height = 0.62;
    const radius = 0.3;

    shape.moveTo(-width + radius, -height);
    shape.lineTo(-0.5, -height);
    shape.lineTo(-0.72, -height - 0.36);
    shape.lineTo(-0.06, -height);
    shape.lineTo(width - radius, -height);
    shape.quadraticCurveTo(width, -height, width, -height + radius);
    shape.lineTo(width, height - radius);
    shape.quadraticCurveTo(width, height, width - radius, height);
    shape.lineTo(-width + radius, height);
    shape.quadraticCurveTo(-width, height, -width, height - radius);
    shape.lineTo(-width, -height + radius);
    shape.quadraticCurveTo(-width, -height, -width + radius, -height);

    const result = new THREE.ExtrudeGeometry(shape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelSize: 0.07,
      bevelThickness: 0.07,
      bevelSegments: 5,
      curveSegments: 14,
    });
    result.translate(0, 0, -0.1);

    return result;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    pulse.current = 1;
  }, [selected]);

  useFrame(({ clock }, delta) => {
    if (!group.current || !dots.current) {
      return;
    }

    const time = clock.elapsedTime;
    pulse.current = damp(pulse.current, 0, 4, Math.min(delta, 0.05));

    group.current.position.y = 1.75 + Math.sin(time * 1.1 + 1) * 0.11;
    group.current.rotation.y = 0.3 + Math.sin(time * 0.7) * 0.12;
    group.current.rotation.z = 0.06 + Math.sin(time * 0.9) * 0.04;
    group.current.scale.setScalar(
      0.86 + Math.sin(pulse.current * Math.PI) * 0.14,
    );
    dots.current.children.forEach((dot, index) => {
      dot.position.y = Math.max(0, Math.sin(time * 3.4 - index * 0.7)) * 0.11;
    });
  });

  return (
    <group ref={group} position={[-1.65, 1.75, -1.75]} scale={0.86}>
      <mesh geometry={geometry} castShadow>
        <meshStandardMaterial color={colors.white} roughness={0.35} />
      </mesh>
      <group ref={dots}>
        {[-0.4, 0, 0.4].map((x) => (
          <mesh key={x} position={[x, 0, 0.2]}>
            <sphereGeometry args={[0.115, 20, 16]} />
            <meshStandardMaterial color={colors.blue} roughness={0.35} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Pencil() {
  return (
    <group position={[0.05, 0.13, 2.02]} rotation={[0, 0.12, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.12, 0.12, 2.4, 6]} />
        <meshStandardMaterial color={colors.sun} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.36, 0]} castShadow>
        <coneGeometry args={[0.12, 0.34, 6]} />
        <meshStandardMaterial color="#f6dcb4" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.48, 0]}>
        <coneGeometry args={[0.042, 0.12, 6]} />
        <meshStandardMaterial color={colors.ink} />
      </mesh>
      <mesh position={[0, -1.3, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.24, 20]} />
        <meshStandardMaterial color={colors.white} roughness={0.6} />
      </mesh>
    </group>
  );
}

function Desk({ sessions, selected, focused, onSelect }: Omit<SceneProps, "active" | "onReady">) {
  const root = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const tray = useMemo(
    () => new RoundedBoxGeometry(5, 0.5, 2.68, 6, 0.22),
    [],
  );

  useEffect(() => () => tray.dispose(), [tray]);

  useFrame(({ pointer }, delta) => {
    if (!root.current) {
      return;
    }

    const step = Math.min(delta, 0.05);

    root.current.rotation.y = damp(
      root.current.rotation.y,
      -0.3 + pointer.x * 0.22,
      3.5,
      step,
    );
    root.current.rotation.x = damp(
      root.current.rotation.x,
      -pointer.y * 0.08,
      3.5,
      step,
    );
  });

  const scale = Math.min(1, viewport.width / 6.5);

  return (
    <group ref={root} rotation={[0, -0.75, 0]} scale={scale} position={[0, -0.35, 0]}>
      <mesh geometry={tray} position={[0, 0.25, 0.45]} castShadow receiveShadow>
        <meshStandardMaterial color={colors.white} roughness={0.5} />
      </mesh>
      <group position={[0, 0, 0.45]}>
        {sessions.map((session, index) => (
          <SessionKey
            key={session.number}
            session={session}
            index={index}
            selected={session.number === selected}
            focused={session.number === focused}
            onSelect={onSelect}
          />
        ))}
      </group>

      <group position={[1.3, 0, -1.95]}>
        <Book y={0.2} color={colors.pale} rotation={0.08} width={2.2} />
        <Book y={0.6} color={colors.sun} rotation={-0.14} />
        <Book y={1} color={colors.blue} rotation={0.16} width={1.9} />
        <GraduationCap selected={selected} />
      </group>

      <ChatBubble selected={selected} />
      <Pencil />

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <shadowMaterial opacity={0.26} color="#050d1f" />
      </mesh>
    </group>
  );
}

export default function SessionScene({ active, onReady, ...props }: SceneProps) {
  useEffect(
    () => () => {
      document.body.style.cursor = "";
    },
    [],
  );

  return (
    <Canvas
      flat
      shadows="percentage"
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 6.6, 8.4], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0.35, 0);
        onReady();
      }}
    >
      <hemisphereLight args={["#ffffff", "#9fbfee", 1.75]} />
      <directionalLight
        castShadow
        position={[-4.5, 8, 4]}
        intensity={2.1}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-normalBias={0.03}
        shadow-radius={5}
      />
      <directionalLight position={[5, 3, -4]} intensity={0.6} color="#ffe9a8" />
      <Desk {...props} />
    </Canvas>
  );
}

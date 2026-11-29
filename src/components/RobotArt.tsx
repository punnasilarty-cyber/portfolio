/** the site's helper: a coral crab hugging a blue cloud with a command prompt, our own pixel drawing of the two
 *  coding mascots the owner chose. 40 × 40 pixels, two units each; `up` turns the prompt toward the top.
 *  The nightcap and shut eyes are shown by globals.css while the corner helper is quiet */
export function RobotArt({ up = false }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" shapeRendering="crispEdges" className={up ? "is-up" : ""}>
      <g>
        <path fill="#8e2a20" d="M14 14h52v2h-52zM14 16h2v2h-2zM64 16h2v2h-2zM14 18h2v2h-2zM64 18h2v2h-2zM14 20h2v2h-2zM64 20h2v2h-2zM14 22h2v2h-2zM64 22h2v2h-2zM14 24h2v2h-2zM64 24h2v2h-2zM2 26h12v2h-12zM66 26h12v2h-12zM2 28h2v2h-2zM76 28h2v2h-2zM2 30h2v2h-2zM76 30h2v2h-2zM2 32h2v2h-2zM76 32h2v2h-2zM2 34h2v2h-2zM76 34h2v2h-2zM2 36h2v2h-2zM76 36h2v2h-2zM2 38h2v2h-2zM76 38h2v2h-2zM2 40h12v2h-12zM66 40h12v2h-12zM14 42h2v2h-2zM64 42h2v2h-2zM14 44h2v2h-2zM64 44h2v2h-2zM14 46h2v2h-2zM64 46h2v2h-2zM14 48h2v2h-2zM64 48h2v2h-2zM14 50h2v2h-2zM64 50h2v2h-2zM14 52h2v2h-2zM64 52h2v2h-2zM14 54h2v2h-2zM24 54h4v2h-4zM36 54h8v2h-8zM52 54h4v2h-4zM64 54h2v2h-2zM14 56h2v2h-2zM22 56h2v2h-2zM28 56h2v2h-2zM34 56h2v2h-2zM44 56h2v2h-2zM50 56h2v2h-2zM56 56h2v2h-2zM64 56h2v2h-2zM14 58h2v2h-2zM22 58h2v2h-2zM28 58h2v2h-2zM34 58h2v2h-2zM44 58h2v2h-2zM50 58h2v2h-2zM56 58h2v2h-2zM64 58h2v2h-2zM14 60h2v2h-2zM22 60h2v2h-2zM28 60h2v2h-2zM34 60h2v2h-2zM44 60h2v2h-2zM50 60h2v2h-2zM56 60h2v2h-2zM64 60h2v2h-2zM14 62h2v2h-2zM22 62h2v2h-2zM28 62h2v2h-2zM34 62h2v2h-2zM44 62h2v2h-2zM50 62h2v2h-2zM56 62h2v2h-2zM64 62h2v2h-2zM14 64h2v2h-2zM22 64h2v2h-2zM28 64h2v2h-2zM34 64h2v2h-2zM44 64h2v2h-2zM50 64h2v2h-2zM56 64h2v2h-2zM64 64h2v2h-2zM14 66h2v2h-2zM22 66h2v2h-2zM28 66h2v2h-2zM34 66h2v2h-2zM44 66h2v2h-2zM50 66h2v2h-2zM56 66h2v2h-2zM64 66h2v2h-2zM14 68h2v2h-2zM22 68h2v2h-2zM28 68h2v2h-2zM34 68h2v2h-2zM44 68h2v2h-2zM50 68h2v2h-2zM56 68h2v2h-2zM64 68h2v2h-2zM14 70h10v2h-10zM28 70h8v2h-8zM44 70h8v2h-8zM56 70h10v2h-10z" />
        <path fill="#ff7d66" d="M16 16h48v2h-48zM4 28h10v2h-10zM66 28h10v2h-10z" />
        <path fill="#f15b45" d="M16 18h48v2h-48zM16 20h48v2h-48zM16 22h48v2h-48zM16 24h48v2h-48zM14 26h52v2h-52zM14 28h52v2h-52zM4 30h72v2h-72zM4 32h72v2h-72zM4 34h72v2h-72zM4 36h72v2h-72zM14 38h52v2h-52zM14 40h52v2h-52zM16 42h48v2h-48zM16 44h48v2h-48zM16 46h48v2h-48zM16 48h48v2h-48zM16 50h48v2h-48zM16 52h8v2h-8zM28 52h8v2h-8zM44 52h8v2h-8zM56 52h8v2h-8zM16 54h8v2h-8zM28 54h8v2h-8zM44 54h8v2h-8zM56 54h8v2h-8zM16 56h6v2h-6zM30 56h4v2h-4zM46 56h4v2h-4zM58 56h6v2h-6zM16 58h6v2h-6zM30 58h4v2h-4zM46 58h4v2h-4zM58 58h6v2h-6zM16 60h6v2h-6zM30 60h4v2h-4zM46 60h4v2h-4zM58 60h6v2h-6zM16 62h6v2h-6zM30 62h4v2h-4zM46 62h4v2h-4zM58 62h6v2h-6zM16 64h6v2h-6zM30 64h4v2h-4zM46 64h4v2h-4zM58 64h6v2h-6zM16 66h6v2h-6zM30 66h4v2h-4zM46 66h4v2h-4zM58 66h6v2h-6z" />
        <path fill="#c33f2e" d="M4 38h10v2h-10zM66 38h10v2h-10zM24 52h4v2h-4zM36 52h8v2h-8zM52 52h4v2h-4zM16 68h6v2h-6zM30 68h4v2h-4zM46 68h4v2h-4zM58 68h6v2h-6z" />
      </g>
      <g className="robot-eyes">
        <path fill="#ffffff" d="M22 20h2v2h-2zM52 20h2v2h-2z" />
        <path fill="#120d10" d="M24 20h4v2h-4zM54 20h4v2h-4zM22 22h6v2h-6zM52 22h6v2h-6zM22 24h6v2h-6zM52 24h6v2h-6zM22 26h6v2h-6zM52 26h6v2h-6z" />
      </g>
      <g className="robot-sleep">
        <path fill="#120d10" d="M20 24h10v2h-10zM50 24h10v2h-10z" />
      </g>
      <g className="robot-sleep">
        <path fill="#4f588a" d="M34 2h22v2h-22zM28 4h6v2h-6zM56 4h8v2h-8zM28 6h2v2h-2zM62 6h2v2h-2zM24 8h4v2h-4zM64 8h6v2h-6zM24 10h2v2h-2zM68 10h2v2h-2zM20 12h42v2h-42zM70 12h4v2h-4zM20 14h2v2h-2zM60 14h8v2h-8zM74 14h2v2h-2zM20 16h42v2h-42zM68 16h2v2h-2zM74 16h2v2h-2zM68 18h8v2h-8zM66 20h2v2h-2zM76 20h2v2h-2zM66 22h2v2h-2zM76 22h2v2h-2zM66 24h2v2h-2zM76 24h2v2h-2zM68 26h8v2h-8z" />
        <path fill="#a9b2e0" d="M34 4h22v2h-22zM30 6h4v2h-4zM56 6h6v2h-6zM26 10h2v2h-2zM64 10h4v2h-4zM70 14h4v2h-4z" />
        <path fill="#8792c8" d="M34 6h22v2h-22zM28 8h36v2h-36zM28 10h36v2h-36zM62 12h8v2h-8zM68 14h2v2h-2zM70 16h4v2h-4z" />
        <path fill="#fdf6ea" d="M22 14h38v2h-38zM68 20h8v2h-8zM68 22h8v2h-8zM68 24h8v2h-8z" />
      </g>
      <g>
        <path fill="#262a9e" d="M42 30h12v2h-12zM28 32h6v2h-6zM40 32h2v2h-2zM54 32h2v2h-2zM24 34h4v2h-4zM34 34h6v2h-6zM56 34h2v2h-2zM22 36h2v2h-2zM56 36h2v2h-2zM22 38h2v2h-2zM58 38h2v2h-2zM22 40h2v2h-2zM58 40h2v2h-2zM22 42h2v2h-2zM56 42h2v2h-2zM20 44h2v2h-2zM58 44h4v2h-4zM18 46h2v2h-2zM60 46h2v2h-2zM18 48h2v2h-2zM62 48h2v2h-2zM16 50h2v2h-2zM62 50h2v2h-2zM16 52h2v2h-2zM62 52h2v2h-2zM18 54h2v2h-2zM62 54h2v2h-2zM18 56h2v2h-2zM60 56h2v2h-2zM20 58h4v2h-4zM56 58h4v2h-4zM24 60h4v2h-4zM54 60h2v2h-2zM28 62h2v2h-2zM38 62h4v2h-4zM52 62h2v2h-2zM30 64h8v2h-8zM42 64h10v2h-10z" />
        <path fill="#a9c1ff" d="M42 32h2v2h-2zM50 32h4v2h-4zM28 34h6v2h-6zM40 34h16v2h-16zM24 36h2v2h-2zM32 36h14v2h-14zM26 38h10v2h-10zM26 40h2v2h-2z" />
        <path fill="#ffffff" d="M44 32h6v2h-6zM26 36h6v2h-6zM24 38h2v2h-2zM24 40h2v2h-2z" />
        <path fill="#86a2ff" d="M46 36h10v2h-10zM36 38h22v2h-22zM28 40h30v2h-30zM24 42h28v2h-28zM22 44h20v2h-20zM20 46h12v2h-12zM20 48h2v2h-2z" />
        <path fill="#6f85ff" d="M52 42h4v2h-4zM42 44h16v2h-16zM32 46h28v2h-28zM22 48h36v2h-36zM18 50h30v2h-30zM18 52h20v2h-20zM20 54h8v2h-8z" />
        <path fill="#5c68fa" d="M58 48h4v2h-4zM48 50h14v2h-14zM38 52h24v2h-24zM28 54h34v2h-34zM20 56h34v2h-34zM24 58h20v2h-20zM28 60h6v2h-6z" />
        <path fill="#4a50e8" d="M54 56h6v2h-6zM44 58h12v2h-12zM34 60h20v2h-20zM30 62h8v2h-8zM42 62h10v2h-10z" />
      </g>
      <g className="robot-prompt">
        <path fill="#ffffff" d="M28 38h6v2h-6zM30 40h6v2h-6zM32 42h6v2h-6zM34 44h6v2h-6zM32 46h6v2h-6zM30 48h6v2h-6zM28 50h6v2h-6zM44 50h12v2h-12zM44 52h12v2h-12z" />
      </g>
      <g className="robot-upward">
        <path fill="#ffffff" d="M32 42h8v2h-8zM30 44h12v2h-12zM28 46h6v2h-6zM38 46h6v2h-6zM26 48h6v2h-6zM40 48h6v2h-6zM42 54h12v2h-12zM42 56h12v2h-12z" />
      </g>
      <g className="robot-hands">
        <path fill="#8e2a20" d="M6 38h8v2h-8zM66 38h8v2h-8zM6 40h2v2h-2zM12 40h2v2h-2zM66 40h2v2h-2zM72 40h2v2h-2zM6 42h2v2h-2zM14 42h8v2h-8zM58 42h8v2h-8zM72 42h2v2h-2zM6 44h2v2h-2zM22 44h2v2h-2zM56 44h2v2h-2zM72 44h2v2h-2zM6 46h2v2h-2zM22 46h2v2h-2zM56 46h2v2h-2zM72 46h2v2h-2zM8 48h2v2h-2zM22 48h2v2h-2zM56 48h2v2h-2zM70 48h2v2h-2zM10 50h12v2h-12zM58 50h12v2h-12z" />
        <path fill="#ff7d66" d="M8 40h4v2h-4zM68 40h4v2h-4zM14 44h8v2h-8zM58 44h8v2h-8z" />
        <path fill="#f15b45" d="M8 42h6v2h-6zM66 42h6v2h-6zM8 44h6v2h-6zM66 44h6v2h-6zM10 46h12v2h-12zM58 46h12v2h-12z" />
        <path fill="#c33f2e" d="M8 46h2v2h-2zM70 46h2v2h-2zM10 48h12v2h-12zM58 48h12v2h-12z" />
      </g>
      <g className="robot-sleep">
        <path fill="#a9b2e0" d="M18 0h6v2h-6zM20 2h2v2h-2zM8 4h8v2h-8zM18 4h6v2h-6zM12 6h2v2h-2zM10 8h2v2h-2zM8 10h8v2h-8zM0 14h8v2h-8zM4 16h2v2h-2zM2 18h2v2h-2zM0 20h8v2h-8z" />
      </g>
    </svg>
  );
}

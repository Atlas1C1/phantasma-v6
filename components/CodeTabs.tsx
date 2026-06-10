"use client";

import { useState } from "react";

type Tab = { label: string; lines: string[] };

const TABS: Tab[] = [
  {
    label: "JS",
    lines: [
      "import { PhantasmaSDK } from 'phantasma-sdk';",
      "",
      "const sdk = new PhantasmaSDK('mainnet');",
      "",
      "const nft = await sdk.smartNFT.get(",
      "  'nft-address'",
      ");",
      "",
      "console.log(nft.rom, nft.ram);",
    ],
  },
  {
    label: "TS",
    lines: [
      "import { PhantasmaSDK, SmartNFT }",
      "  from 'phantasma-sdk';",
      "",
      "const sdk = new PhantasmaSDK('mainnet');",
      "",
      "const nft: SmartNFT =",
      "  await sdk.smartNFT.get('nft-address');",
      "",
      "console.log(nft.rom, nft.ram);",
    ],
  },
  {
    label: "C#",
    lines: [
      "using Phantasma.SDK;",
      "",
      "var sdk = new PhantasmaSDK(\"mainnet\");",
      "",
      "var nft = await sdk.SmartNFT",
      "  .GetAsync(\"nft-address\");",
      "",
      "Console.WriteLine(nft.Rom);",
    ],
  },
  {
    label: "Unity",
    lines: [
      "using Phantasma.Unity;",
      "",
      "public class Loot : MonoBehaviour {",
      "  async void Start() {",
      "    var nft = await Phantasma",
      "      .SmartNFT.Get(\"nft-address\");",
      "    ApplyStats(nft.Ram);",
      "  }",
      "}",
    ],
  },
];

export default function CodeTabs() {
  const [active, setActive] = useState(0);

  return (
    <div className="code-window">
      <div className="code-tabs" role="tablist" aria-label="SDK languages">
        {TABS.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            type="button"
            aria-selected={active === i}
            className={`code-tab${active === i ? " is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <pre className="code-body">
        <code>
          {TABS[active].lines.map((line, i) => (
            <span className="code-line" key={`${active}-${i}`}>
              <span className="code-num">{i + 1}</span>
              <span className="code-text">{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
# Freefall-Windows

TypeScript session planner and DXGI desktop-duplication coordinator (`v0.2.0`) for **Freefall** (`walidboulanouar/freefall`)—pairing a streaming voice-and-vision planner with a sub-second fast decision loop across **OpenAI**, **Anthropic**, **Gemini**, **OpenRouter**, and local **Ollama** endpoints.

<p align="center">
<img width="1600" height="800" alt="images1" src="https://github.com/user-attachments/assets/27837e27-1c62-4691-9c7a-d6a03b9eff68" />
<img width="1600" height="900" alt="images2" src="https://github.com/user-attachments/assets/d8b9c1c4-638f-4357-bab1-cd1139ffd86b" />


## DXGI Frame Stream and Fast Decision Loop
- **Adaptive capture cadence**: tracks active display deltas and encodes clean bounding regions via [`dxgi_capture.ts`](files/src/dxgi_capture.ts).
- **Sub-second turn arbitration**: balances planner reasoning latency against fast ~736 ms UI actions inside [`decision_loop.ts`](files/src/decision_loop.ts).

<p align="center">
<img width="1600" height="900" alt="images3" src="https://github.com/user-attachments/assets/c79a0605-ae52-4d19-887c-8bc4c649e6a2" />
<img width="1600" height="900" alt="images4" src="https://github.com/user-attachments/assets/4a1a2ad3-40d8-4fae-a127-abf622bc0488" />

## Dry-Run and Background Safety Gates
1. Enforce explicit `dry-run`, `background`, or `drive` action approvals through [`safety_gate.ts`](files/src/safety_gate.ts).
2. Inspect project metadata in [`files/package.json`](files/package.json).

<img width="720" height="762" alt="images5" src="https://github.com/user-attachments/assets/9cc872ec-5a43-4097-9a3a-e99bcf7b47aa" />

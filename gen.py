"""Genera imágenes con LCM Dreamshaper v7 (CPU, 4 pasos). Uso: python gen.py prompts.json outdir"""
import sys, json, os, time, torch
from diffusers import DiffusionPipeline
P = json.load(open(sys.argv[1], encoding="utf8")); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
STYLE = P.get("style", "epic classical oil painting, dramatic cinematic lighting, warm ochre and gold tones, rich detail, historical illustration, masterpiece")
torch.set_num_threads(os.cpu_count())
pipe = DiffusionPipeline.from_pretrained("SimianLuo/LCM_Dreamshaper_v7", torch_dtype=torch.float32)
for i, sc in enumerate(P["scenes"]):
    f = f"{out}/{i+1:03d}.png"
    if os.path.exists(f): continue
    t = time.time()
    img = pipe(prompt=f"{sc}, {STYLE}", num_inference_steps=4, guidance_scale=8.0, width=768, height=432, lcm_origin_steps=50, generator=torch.Generator("cpu").manual_seed(100 + i)).images[0]
    img.save(f); print("OK", f, round(time.time() - t), "s", flush=True)

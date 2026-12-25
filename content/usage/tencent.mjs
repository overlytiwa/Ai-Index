const ref = (publisher,title,url) => [publisher,title,url,null,'2026-12-25'];
const repo3d = ref('Tencent Hunyuan','Hunyuan3D 2.1 installation and inference','https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1');
const weights3d = ref('Tencent Hunyuan','Hunyuan3D 2.1 weights','https://huggingface.co/tencent/Hunyuan3D-2.1');
const modelCard = id => ref('Tencent Hunyuan',id+' model card','https://huggingface.co/tencent/'+id);
const serving = (id,quantized) => ({
  title:'Serve '+id+' and check a text response',
  sources:[modelCard(id),ref('Tensor serving','vLLM repository','https://github.com/vllm-project/vllm')],
  input:'A short text prompt or an image and text request.',
  output:'Generated text in an OpenAI-compatible chat response.',
  prerequisites:'Review the Tencent Hy license and the model card. Use CUDA-capable multi-GPU hardware, Docker or a supported vLLM build, and sufficient storage and memory for this checkpoint.',
  steps:[
    ['Select the checkpoint','Use the exact repository ID. '+(quantized?'This is the INT4 variant; do not accidentally load the full-size weights.':'This is the standard checkpoint, not the separately quantized variant.')],
    ['Start a compatible server','Follow the card’s vLLM or SGLang deployment recipe. Its vLLM image is vllm/vllm-openai:hy41-flash; the example uses eight-way tensor parallelism. Bind the port only to loopback for local testing. Keep the served model name as hy4.1-flash.'],
    ['Run a short task','After the server reports readiness, query its local chat completions endpoint with a bounded prompt and output budget. Inspect the answer and repeat using the same fixture when comparing variants.'],
    ['Evaluate images separately','Use the image-input message format documented in the card, with a reference you own or can share. Compare the returned description against the visible image.']
  ],
  example:{label:'Local API request after the documented server is running',code:true,text:'curl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model":"hy4.1-flash","messages":[{"role":"user","content":"Summarize the difference between a comet and an asteroid in one sentence."}],"max_tokens":128,"chat_template_kwargs":{"reasoning_effort":"no_think"}}\''},
  check:'Inspect the text in choices[0].message.content and compare against a known answer. Confirm the startup logs identify the intended checkpoint.',
  limits:'The publisher’s deployment procedure has not been executed here. Large context windows and GPU allocations are hardware-dependent. Quantization can alter output accuracy; benchmark both variants on the same inputs.'
});
export const tencentWorkflows = {
  hyFlash: serving('Hy4.1-flash',false),
  hyFlashInt4: serving('Hy4.1-flash-INT4',true),
  shape21:{
    title:'Generate a geometry mesh with Hunyuan3D-DiT 2.1',
    sources:[repo3d,weights3d],
    input:'One image with a clear subject.',
    output:'A geometry-only 3D mesh exported to GLB.',
    prerequisites:'Python 3.10, the repository checkout, compatible PyTorch and CUDA installation, and the pinned repository requirements. The publisher reports about 10 GB GPU memory for shape generation.',
    steps:[
      ['Install the shape environment','Follow the repository’s installation guide for the supported PyTorch/CUDA versions and required Python packages. Run from the repository root and put hy3dshape on the Python module path.'],
      ['Prepare an image','Choose a single image showing the subject clearly. Make sure the asset is one you are permitted to use.'],
      ['Load and export','Load Hunyuan3DDiTFlowMatchingPipeline from the documented checkpoint. Export the first returned mesh as GLB.'],
      ['Inspect the mesh','Open the GLB in a 3D viewer; check scale, silhouette, mesh connectivity and unseen surfaces before generating materials.']
    ],
    example:{label:'Python shape stage from the repository root',code:true,text:'import sys\nsys.path.insert(0, "./hy3dshape")\nfrom hy3dshape.pipelines import Hunyuan3DDiTFlowMatchingPipeline\n\nshape = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained("tencent/Hunyuan3D-2.1")\nmesh = shape(image="assets/demo.png")[0]\nmesh.export("shape.glb")'},
    check:'The exported GLB opens as a visible mesh with plausible subject geometry. Inspect its normals and missing or unwanted faces.',
    limits:'This is a geometry stage with single-image conditioning. It does not produce complete painted materials; the publisher’s memory figures are approximate. This workflow is documented rather than locally executed here.'
  },
  paint21:{
    title:'Texture an existing mesh with Hunyuan3D-Paint 2.1',
    sources:[repo3d,weights3d],
    input:'An input mesh and one reference image.',
    output:'A textured OBJ and its material/texture files; optional GLB with the documented Blender dependency.',
    prerequisites:'The same Python/CUDA setup as the shape stage, the repository’s compiled rasterizer and mesh painter, and the documented RealESRGAN_x4plus.pth checkpoint. Tencent reports roughly 21 GB VRAM for texture alone and 29 GB for both stages.',
    steps:[
      ['Prepare the mesh','Generate or import a mesh that has been checked for topology and scale. Keep the reference image separate.'],
      ['Build the texture dependencies','Follow the paint-stage installation commands in the repository, including its rasterizer, mesh painter, and RealESRGAN asset. Run from the repository root.'],
      ['Configure and paint','Use Hunyuan3DPaintConfig with the rendered view count and resolution; provide the checkpoint path and the source mesh and image. Export OBJ by setting save_glb=False.'],
      ['Review all surfaces','Inspect UVs, materials and consistency on the hidden side of the object. If GLB is needed, follow the publisher’s compatible Blender bpy wheel instructions.']
    ],
    example:{label:'Python paint stage from the repository root',code:true,text:'import sys\nsys.path.insert(0, "./hy3dpaint")\nfrom torchvision_fix import apply_fix\napply_fix()\nfrom textureGenPipeline import Hunyuan3DPaintConfig, Hunyuan3DPaintPipeline\n\nconfig = Hunyuan3DPaintConfig(max_num_view=6, resolution=512)\nconfig.realesrgan_ckpt_path = "hy3dpaint/ckpt/RealESRGAN_x4plus.pth"\npaint = Hunyuan3DPaintPipeline(config)\npaint(mesh_path="shape.glb", image_path="assets/demo.png", save_glb=False)'},
    check:'Open the textured OBJ and associated materials together. Inspect seams and color/roughness at different viewing angles.',
    limits:'The stage renders its own views; batching external images does not establish multi-view support. The documented setup requires GPU-specific compiled components and was not executed here.'
  }
};
export const tencentRules = [
  ['hyFlash',m=>m.id==='tencent-hy4-1-flash'],
  ['hyFlashInt4',m=>m.id==='tencent-hy4-1-flash-int4'],
  ['shape21',m=>m.id==='hunyuan3d-dit-v2-1'],
  ['paint21',m=>m.id==='hunyuan3d-paint-v2-1']
];

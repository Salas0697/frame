/* Finishes affect the entire composition: background, photos, paper and text.
 * Pixel rendering also works on WebKit without CanvasRenderingContext2D.filter. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FrameFinish = api;
})(typeof window !== 'undefined' ? window : globalThis, () => {
  const recipes = {
    clean: [], film: [['contrast', 1.02], ['saturate', .88], ['sepia', .13]],
    soft: [['contrast', .96], ['saturate', .93], ['brightness', 1.02]],
    mono: [['grayscale', 1], ['contrast', 1.05]],
    punchy: [['contrast', 1.08], ['saturate', 1.18]],
    vintage_matte: [["contrast",0.88],["saturate",0.68],["sepia",0.2],["brightness",1.035]],
    espresso: [["contrast",0.94],["saturate",0.64],["sepia",0.36],["brightness",0.96]],
    olive: [["contrast",0.9],["saturate",0.52],["sepia",0.16]],
    blue_hour: [["contrast",0.91],["saturate",0.56],["brightness",1.06]],
    nostalgic_90s: [["contrast",0.93],["saturate",0.79],["sepia",0.12],["brightness",1.02]],
    silver_fade: [["grayscale",1],["contrast",0.82],["brightness",1.035]]
  };
  const recipe = (finish,intensity=100) => {
    const n=Number(intensity),t=Number.isFinite(n)?Math.max(0,Math.min(1,n/100)):1;
    if(t===0)return [];
    return (recipes[finish]||recipes.clean).map(([name,value])=>{
      const neutral=['sepia','grayscale'].includes(name)?0:1;
      return [name,Number((neutral+(value-neutral)*t).toFixed(6))];
    });
  };
  const clamp = n => Math.max(0, Math.min(255, n));
  function filter(finish,intensity=100) { return recipe(finish,intensity).map(([name, value]) => `${name}(${value})`).join(' ') || 'none'; }
  function apply(imageData, finish, intensity=100) {
    const steps = recipe(finish,intensity), data = imageData.data;
    if (!steps.length) return imageData;
    for (let i = 0; i < data.length; i += 4) {
      let r = data[i], g = data[i + 1], b = data[i + 2];
      for (const [name, amount] of steps) {
        if (name === 'contrast') { r = (r - 127.5) * amount + 127.5; g = (g - 127.5) * amount + 127.5; b = (b - 127.5) * amount + 127.5; }
        if (name === 'brightness') { r *= amount; g *= amount; b *= amount; }
        if (name === 'saturate' || name === 'grayscale') {
          const saturation = name === 'grayscale' ? 1 - amount : amount;
          const y = .2126 * r + .7152 * g + .0722 * b;
          r = y + (r - y) * saturation; g = y + (g - y) * saturation; b = y + (b - y) * saturation;
        }
        if (name === 'sepia') {
          const nr = .393 * r + .769 * g + .189 * b;
          const ng = .349 * r + .686 * g + .168 * b;
          const nb = .272 * r + .534 * g + .131 * b;
          r += (nr - r) * amount; g += (ng - g) * amount; b += (nb - b) * amount;
        }
        r = clamp(r); g = clamp(g); b = clamp(b);
      }
      data[i] = r; data[i + 1] = g; data[i + 2] = b;
    }
    return imageData;
  }
  return {filter, apply};
});

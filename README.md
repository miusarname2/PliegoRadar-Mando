# Mandao

Landing de `pliegos.mandao.com`. Astro + Tailwind CSS v4, sin CDN de estilos.

## Antes de publicar

En `src/config/site.ts` hay tres valores por cambiar (marcados con `TODO`):

1. `whatsappNumber` y `whatsappDisplay`: tu número real, formato internacional sin `+`.
2. `calUrl`: el enlace de tu agenda de 15 minutos.
3. `web3formsKey`: la `access_key` de [web3forms.com](https://web3forms.com). Si la dejas vacía, el formulario abre WhatsApp con el mensaje prellenado.

Los ejemplos de resúmenes (Hero y `DeliverablePreview.astro`) son inventados y la página lo dice. Cuando tengas un proceso real de SECOP II, cámbialo por él y quita la nota.

## Marca

`public/brand/` trae el isotipo, los logos (claro y oscuro, SVG), el logo horizontal y el avatar de WhatsApp. `public/og-image.png` es la imagen para compartir en WhatsApp y LinkedIn.

## Comandos

```bash
npm install
npm run dev
npm run build
```

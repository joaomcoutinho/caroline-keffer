import Image, { type ImageProps } from "next/image";
import { medidasImagens } from "@/lib/medidas-imagens";

/*
  next/image com `fill` sai sem width e height no <img>, e o Next não aceita
  os dois juntos. O conferir-seo (1.20) quer as medidas numéricas em toda
  imagem (07/12/2026).

  Aqui a foto de `fill` vira uma imagem com width/height = tamanho real do
  arquivo (lib/medidas-imagens.ts, gerado por scripts/variantes-imagem.mjs) e o
  MESMO estilo em linha que o `fill` aplicava: absoluta, 100% × 100%, colada
  nas quatro bordas da moldura. O estilo em linha manda no tamanho, então a
  caixa na tela não muda; o srcset e o sizes também saem iguais (com `sizes`
  o Next ignora o width ao montar o srcset).

  Foto sem medida conhecida (endereço de fora, arquivo novo antes de rodar o
  script) continua no `fill` de antes.
*/
const PREENCHE = {
  position: "absolute",
  height: "100%",
  width: "100%",
  left: 0,
  top: 0,
  right: 0,
  bottom: 0,
} as const;

function medidaDe(src: ImageProps["src"]) {
  if (typeof src !== "string") return undefined;
  const i = src.indexOf("/images/");
  return i < 0 ? undefined : medidasImagens[src.slice(i).split(/[?#]/)[0]];
}

export function Foto({ fill, style, alt, ...props }: ImageProps) {
  const medida = fill ? medidaDe(props.src) : undefined;
  if (!medida) return <Image fill={fill} style={style} alt={alt} {...props} />;
  return (
    <Image
      {...props}
      alt={alt}
      width={medida[0]}
      height={medida[1]}
      style={{ ...PREENCHE, ...style }}
    />
  );
}

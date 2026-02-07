import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";

type BuildQrOptions = {
  url: string;
  outPngPath: string;
  outSvgPath: string;
};

export async function buildQrCode(options: BuildQrOptions): Promise<void> {
  await fs.promises.mkdir(path.dirname(options.outPngPath), { recursive: true });
  await fs.promises.mkdir(path.dirname(options.outSvgPath), { recursive: true });

  const pngBuffer = await QRCode.toBuffer(options.url, {
    errorCorrectionLevel: "M",
    width: 768,
    margin: 2
  });

  const svgText = await QRCode.toString(options.url, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2
  });

  await Promise.all([
    fs.promises.writeFile(options.outPngPath, pngBuffer),
    fs.promises.writeFile(options.outSvgPath, svgText, "utf8")
  ]);
}

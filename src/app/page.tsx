"use client";

import React, { useState } from "react";

interface SignatureData {
  nombre: string;
  telefono: string;
  fotoUrl: string;
}

const DEFAULT_FOTO_URL =
  "https://distripen.com/img/cms/Firma%20Asesores%202025/Foto%20Prefil.png";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeFotoUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return DEFAULT_FOTO_URL;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:") return DEFAULT_FOTO_URL;
    return url.href;
  } catch {
    return DEFAULT_FOTO_URL;
  }
}

function resolveSignatureFields(data: SignatureData) {
  return {
    nombre: data.nombre.trim() || "Nombre Apellido",
    telefono: data.telefono.trim() || "000 000 0000",
    fotoUrl: sanitizeFotoUrl(data.fotoUrl),
  };
}

export function generarFirmaHTML(data: SignatureData): string {
  const fields = resolveSignatureFields(data);
  const nombre = escapeHtml(fields.nombre);
  const telefono = escapeHtml(fields.telefono);
  const fotoUrl = escapeHtml(fields.fotoUrl);
  const cargo = "Asesor/a comercial";

  return `<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;border-collapse:collapse;color:#212121;font-family:Arial,Helvetica,sans-serif;font-size:12px;">
<tbody>
<tr>
<td width="180" valign="middle" align="center" style="width:180px;padding:0;">
<img src="https://distripen.com/img/cms/Firma%20Asesores%202025/Logo.png" alt="Logo Distripen" width="175" height="116" border="0" style="width:175px;height:116px;display:block;border:0;margin:0 auto;">
</td>
<td width="250" valign="middle" style="width:250px;padding:0 8px;">
<p style="margin:0;font-family:'Arial Black','Arial Bold',Gadget,sans-serif;font-size:18px;font-weight:900;color:#333333;line-height:1.2;">${nombre}</p>
<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:4px 0 0;">
<tbody><tr><td bgcolor="#FFD93D" style="background-color:#FFD93D;padding:7px 10px;border-radius:50px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#333333;line-height:1.2;">${cargo}</td></tr></tbody>
</table>
<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:8px 0 0;">
<tbody>
<tr>
<td width="32" valign="middle" style="padding:2px 8px 2px 0;"><img src="https://distripen.com/img/cms/Firma%20Asesores%202025/icono-whatsapp.png" alt="Celular" width="24" height="24" border="0" style="width:24px;height:24px;display:block;border:0;"></td>
<td valign="middle" style="padding:2px 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#212121;line-height:1.3;">${telefono} | (601) 482 4377</td>
</tr>
<tr>
<td width="32" valign="middle" style="padding:2px 8px 2px 0;"><img src="https://distripen.com/img/cms/Firma%20Asesores%202025/icono-ubicacion.png" alt="Ubicación" width="21" height="32" border="0" style="width:21px;height:32px;display:block;border:0;"></td>
<td valign="middle" style="padding:2px 0;"><a href="https://maps.app.goo.gl/BgW6YaRzJY255meK7" target="_blank" style="color:#212121;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;line-height:1.3;">Carrera 68H No. 65 - 32, Bogotá</a></td>
</tr>
<tr>
<td width="32" valign="middle" style="padding:2px 8px 2px 0;"><img src="https://distripen.com/img/cms/Firma%20Asesores%202025/icono-web.png" alt="Página web" width="24" height="24" border="0" style="width:24px;height:24px;display:block;border:0;"></td>
<td valign="middle" style="padding:2px 0;"><a href="http://www.distripen.com/" target="_blank" style="color:#212121;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;line-height:1.3;">www.distripen.com</a></td>
</tr>
</tbody>
</table>
<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:15px 0 0;">
<tbody><tr>
<td style="padding:0 5px 0 0;"><a href="https://es-la.facebook.com/distripen" target="_blank" style="text-decoration:none;border:0;display:block;"><img src="https://distripen.com/img/cms/Firma%20Asesores%202025/icono-faebook.png" alt="Facebook" width="24" height="24" border="0" style="width:24px;height:24px;display:block;border:0;"></a></td>
<td style="padding:0 5px 0 0;"><a href="https://www.instagram.com/distripen/?hl=es" target="_blank" style="text-decoration:none;border:0;display:block;"><img src="https://distripen.com/img/cms/Firma%20Asesores%202025/icono-instagram.png" alt="Instagram" width="24" height="24" border="0" style="width:24px;height:24px;display:block;border:0;"></a></td>
<td style="padding:0;"><a href="https://co.linkedin.com/company/distripen" target="_blank" style="text-decoration:none;border:0;display:block;"><img src="https://distripen.com/img/cms/Firma%20Asesores%202025/icono-linkedin.png" alt="LinkedIn" width="24" height="24" border="0" style="width:24px;height:24px;display:block;border:0;"></a></td>
</tr></tbody>
</table>
</td>
<td width="170" valign="middle" align="center" style="width:170px;padding:0;">
<img src="${fotoUrl}" alt="Foto perfil" width="170" height="210" border="0" style="width:170px;height:210px;display:block;border:0;margin:0 auto;">
</td>
</tr>
<tr>
<td colspan="3" style="padding:5px 0;">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;border-collapse:collapse;">
<tbody>
<tr>
<td width="150" align="center" valign="middle" style="width:150px;padding:5px;"><img src="https://distripen.com/img/cms/Firma%20Asesores%202025/EQA.png" alt="EQA" width="48" height="50" border="0" style="width:48px;height:50px;display:block;border:0;margin:0 auto;"></td>
<td width="150" align="center" valign="middle" style="width:150px;padding:5px;"><img src="https://distripen.com/img/cms/Firma%20Asesores%202025/Fenalco.png" alt="Fenalco Solidario" width="74" height="35" border="0" style="width:74px;height:35px;display:block;border:0;margin:0 auto;"></td>
<td width="150" align="center" valign="middle" style="width:150px;padding:5px;"><img src="https://distripen.com/img/cms/Certificados%20Distripen/SEDEX.png" alt="SEDEX" width="87" height="23" border="0" style="width:87px;height:23px;display:block;border:0;margin:0 auto;"></td>
<td width="150" align="center" valign="middle" style="width:150px;padding:5px;"><img src="https://distripen.com/img/cms/Firma%20Asesores%202025/ecovadis.png" alt="EcoVadis" width="117" height="21" border="0" style="width:117px;height:21px;display:block;border:0;margin:0 auto;"></td>
</tr>
<tr>
<td width="150" align="center" valign="middle" style="width:150px;padding:0 2px 5px;"><p style="margin:0 0 5px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.3;color:#6d6d6d;"><b>ISO 9001 Calidad</b></p></td>
<td width="150" align="center" valign="middle" style="width:150px;padding:0 2px 5px;"><p style="margin:0 0 5px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.3;color:#6d6d6d;"><b>Carbono Neutro</b></p></td>
<td width="150" align="center" valign="middle" style="width:150px;padding:0 2px 5px;"><p style="margin:0 0 5px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.3;color:#6d6d6d;"><b>Comercio Ético</b></p></td>
<td width="150" align="center" valign="middle" style="width:150px;padding:0 2px 5px;"><p style="margin:0 0 5px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.3;color:#6d6d6d;"><b>Sostenibilidad y<br>Resp. Social</b></p></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td colspan="3" style="padding:0 0 5px;">
<a rel="noopener noreferrer" href="https://distripen.com/blog/" target="_blank" style="text-decoration:none;border:0;display:block;"><img src="https://distripen.com/images/Banner-Correo-blog.png" alt="Banner Blog" width="600" height="54" border="0" style="width:600px;height:54px;display:block;border:0;"></a>
<p style="margin:15px 0 0;text-align:justify;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#212121;line-height:1.4;">Si desea diligenciar la encuesta de calidad, por favor ingrese <a href="https://docs.google.com/forms/d/e/1FAIpQLSeNvfBzRDKwUUuG8LSlFoF6YeNLKvHOywDGpjSJ2uvO107gZg/viewform" target="_blank" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#212121;line-height:1.4;">aquí</a>.</p>
<p style="margin:15px 0 0;text-align:justify;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#555555;line-height:1.4;">AVISO LEGAL: La información contenida en este mensaje es confidencial y para uso exclusivo de la persona u organización a la cual está dirigida. Si no es el receptor autorizado, cualquier retención, difusión, distribución o copia de este mensaje es prohibida y sancionada por la ley. Si por error recibe este mensaje, por favor reenvíelo al remitente y borre el mensaje recibido inmediatamente. Los archivos anexos han sido escaneados y se cree que están libres de virus. Sin embargo, es responsabilidad del receptor asegurarse de ello. DISTRIPEN no se hace responsable por pérdidas o daños causados por su uso. Si desea diligenciar una No Conformidad, por favor ingrese <a rel="noopener noreferrer" href="https://www.appsheet.com/newshortcut/d71ac75e-6f49-4870-b09d-e67dad77a0ba" target="_blank" style="color:#555555;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.4;">aquí</a>.</p>
</td>
</tr>
</tbody>
</table>`;
}

export function generarFirmaTexto(data: SignatureData): string {
  const { nombre, telefono } = resolveSignatureFields(data);
  return [
    nombre,
    "Asesor/a comercial",
    `${telefono} | (601) 482 4377`,
    "Carrera 68H No. 65 - 32, Bogotá",
    "www.distripen.com",
    "",
    "Encuesta de calidad: https://docs.google.com/forms/d/e/1FAIpQLSeNvfBzRDKwUUuG8LSlFoF6YeNLKvHOywDGpjSJ2uvO107gZg/viewform",
    "",
    "AVISO LEGAL: La información contenida en este mensaje es confidencial y para uso exclusivo de la persona u organización a la cual está dirigida. Si no es el receptor autorizado, cualquier retención, difusión, distribución o copia de este mensaje es prohibida y sancionada por la ley. Si por error recibe este mensaje, por favor reenvíelo al remitente y borre el mensaje recibido inmediatamente. Los archivos anexos han sido escaneados y se cree que están libres de virus. Sin embargo, es responsabilidad del receptor asegurarse de ello. DISTRIPEN no se hace responsable por pérdidas o daños causados por su uso. Si desea diligenciar una No Conformidad, por favor ingrese aquí: https://www.appsheet.com/newshortcut/d71ac75e-6f49-4870-b09d-e67dad77a0ba",
  ].join("\n");
}

export default function Home() {
  const [form, setForm] = useState<SignatureData>({
    nombre: "",
    telefono: "",
    fotoUrl: "",
  });

  const [copiado, setCopiado] = useState(false);
  const [mostrarCodigo, setMostrarCodigo] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const firmaHTML = generarFirmaHTML(form);
  const camposRequeridos = form.nombre.trim() !== "";

  const marcarCopiado = () => {
    setCopiado(true);
    setTimeout(() => setCopiado(false), 4000);
  };

  const copiarConExecCommand = (): boolean => {
    const container = document.createElement("div");
    container.setAttribute("contenteditable", "true");
    container.style.cssText =
      "position:fixed;top:-9999px;left:-9999px;opacity:0;pointer-events:none;";
    container.innerHTML = firmaHTML;
    document.body.appendChild(container);

    const range = document.createRange();
    range.selectNodeContents(container);
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
      selection.addRange(range);
    }

    let success = false;
    try {
      success = document.execCommand("copy");
    } catch {
      success = false;
    }

    if (selection) selection.removeAllRanges();
    document.body.removeChild(container);
    return success;
  };

  const copiarAlPortapapeles = async () => {
    const plainText = generarFirmaTexto(form);

    try {
      if (navigator.clipboard && typeof ClipboardItem !== "undefined") {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([firmaHTML], { type: "text/html" }),
            "text/plain": new Blob([plainText], { type: "text/plain" }),
          }),
        ]);
        marcarCopiado();
        return;
      }
    } catch {
      // Fall through to the execCommand path below.
    }

    try {
      if (copiarConExecCommand()) {
        marcarCopiado();
        return;
      }
    } catch {
      // Show the same error as a failed Clipboard API call.
    }

    alert(
      "No se pudo copiar automáticamente. Por favor copia el código HTML manualmente.",
    );
  };

  const campos = [
    {
      name: "nombre",
      label: "Nombre completo del asesor",
      placeholder: "Ej: Ana María Arias",
      required: true,
      type: "text",
    },
    {
      name: "telefono",
      label: "Teléfono / WhatsApp",
      placeholder: "Ej: 310 674 9048",
      required: false,
      type: "text",
    },
    {
      name: "fotoUrl",
      label: "URL de foto de perfil del asesor",
      placeholder: "Ej: https://distripen.com/img/cms/.../foto.png",
      required: false,
      type: "url",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-yellow-400 py-8 px-4 text-center shadow-md">
        <img
          src="https://distripen.com/img/cms/Firma%20Asesores%202025/Logo.png"
          alt="Distripen"
          className="h-12 mx-auto mb-3 object-contain"
        />
        <h1 className="text-2xl font-bold text-gray-800">
          Generador de Firma de Correo
        </h1>
        <p className="text-gray-700 text-sm mt-1">
          Llena los datos de la asesora, previsualiza y copia la firma con un
          clic
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulario */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-5">
            📝 Datos de la asesora
          </h2>
          <div className="space-y-4">
            {campos.map((campo) => (
              <div key={campo.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {campo.label}
                  {campo.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>
                <input
                  type={campo.type}
                  name={campo.name}
                  value={form[campo.name as keyof SignatureData]}
                  onChange={handleChange}
                  placeholder={campo.placeholder}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition"
                />
              </div>
            ))}
          </div>

          <div className="mt-5 bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-700">
            <strong>💡 Tip:</strong> El logo de Distripen, los certificados,
            banners y aviso legal se incluyen automáticamente en todas las
            firmas. Solo necesitas cambiar los datos personales de cada asesora.
          </div>

          {!camposRequeridos && (
            <p className="mt-3 text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              ⚠️ Completa el <strong>nombre</strong> para habilitar el botón de
              copiar.
            </p>
          )}
        </div>

        {/* Vista previa + Acciones */}
        <div className="space-y-5">
          {/* Preview */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              👁️ Vista previa
            </h2>
            <div className="border border-gray-200 rounded-lg p-3 bg-white overflow-auto">
              <div dangerouslySetInnerHTML={{ __html: firmaHTML }} />
            </div>
          </div>

          {/* Botón copiar */}
          <button
            onClick={copiarAlPortapapeles}
            disabled={!camposRequeridos}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-200 shadow-sm ${
              camposRequeridos
                ? copiado
                  ? "bg-green-500 text-white cursor-default"
                  : "bg-yellow-400 hover:bg-yellow-500 text-gray-900 cursor-pointer"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {copiado ? "✅ ¡Copiado al portapapeles!" : "📋 Copiar firma"}
          </button>

          {/* Instrucciones Gmail */}
          {copiado && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800">
              <p className="font-semibold mb-2">
                🎉 ¡Listo! Pasos para pegar en Gmail:
              </p>
              <ol className="list-decimal list-inside space-y-1 text-green-700">
                <li>
                  Abre <strong>Gmail</strong> en tu navegador
                </li>
                <li>
                  Haz clic en ⚙️ <strong>Configuración</strong> → &quot;Ver toda
                  la configuración&quot;
                </li>
                <li>
                  Ve a la pestaña <strong>General</strong> → sección{" "}
                  <strong>Firma</strong>
                </li>
                <li>
                  Crea o edita una firma y haz clic dentro del cuadro de texto
                </li>
                <li>
                  Pega con <strong>Ctrl+V</strong> (Windows) o{" "}
                  <strong>Cmd+V</strong> (Mac)
                </li>
                <li>
                  Haz clic en <strong>&quot;Guardar cambios&quot;</strong> al
                  final de la página
                </li>
              </ol>
            </div>
          )}

          {/* Toggle código HTML */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
            <button
              onClick={() => setMostrarCodigo(!mostrarCodigo)}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
            >
              {mostrarCodigo
                ? "🔼 Ocultar código HTML"
                : "🔽 Ver código HTML (avanzado)"}
            </button>
            {mostrarCodigo && (
              <pre className="mt-3 text-xs bg-gray-900 text-green-400 rounded-lg p-3 overflow-auto max-h-64 whitespace-pre-wrap break-all">
                {firmaHTML}
              </pre>
            )}
          </div>
        </div>
      </div>

      <footer className="text-center text-xs text-gray-400 py-6">
        Generador de firmas Distripen · Uso interno
      </footer>
    </main>
  );
}

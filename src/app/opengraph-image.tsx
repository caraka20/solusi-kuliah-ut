import {
  ImageResponse,
} from "next/og";

export const runtime =
  "edge";

export const alt =
  "Solusi Kuliah UT - Tuton, Diskusi, Tugas, KARIL dan Metode Penelitian";

export const size = {
  width:
    1200,

  height:
    630,
};

export const contentType =
  "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position:
            "relative",

          display:
            "flex",

          width:
            "100%",

          height:
            "100%",

          overflow:
            "hidden",

          background:
            "linear-gradient(135deg, #081827 0%, #0f2d3d 50%, #0b4950 100%)",

          color:
            "white",

          fontFamily:
            "Arial, Helvetica, sans-serif",
        }}
      >
        {/* ================================= */}
        {/* BACKGROUND DECORATION */}
        {/* ================================= */}

        <div
          style={{
            position:
              "absolute",

            width:
              520,

            height:
              520,

            borderRadius:
              999,

            left:
              -160,

            top:
              -190,

            background:
              "rgba(20, 184, 166, 0.16)",

            filter:
              "blur(10px)",
          }}
        />

        <div
          style={{
            position:
              "absolute",

            width:
              460,

            height:
              460,

            borderRadius:
              999,

            right:
              -120,

            bottom:
              -220,

            background:
              "rgba(56, 189, 248, 0.12)",
          }}
        />

        <div
          style={{
            position:
              "absolute",

            right:
              52,

            top:
              48,

            width:
              270,

            height:
              270,

            borderRadius:
              48,

            border:
              "1px solid rgba(255,255,255,0.08)",

            transform:
              "rotate(12deg)",

            background:
              "rgba(255,255,255,0.025)",
          }}
        />

        {/* ================================= */}
        {/* MAIN CONTENT */}
        {/* ================================= */}

        <div
          style={{
            position:
              "relative",

            zIndex:
              2,

            display:
              "flex",

            flexDirection:
              "column",

            width:
              "100%",

            height:
              "100%",

            padding:
              "54px 64px 48px",
          }}
        >
          {/* TOP */}

          <div
            style={{
              display:
                "flex",

              alignItems:
                "center",

              justifyContent:
                "space-between",
            }}
          >
            <div
              style={{
                display:
                  "flex",

                alignItems:
                  "center",

                gap:
                  14,
              }}
            >
              <div
                style={{
                  display:
                    "flex",

                  alignItems:
                    "center",

                  justifyContent:
                    "center",

                  width:
                    52,

                  height:
                    52,

                  borderRadius:
                    15,

                  background:
                    "#14b8a6",

                  color:
                    "#052e2b",

                  fontSize:
                    26,

                  fontWeight:
                    900,
                }}
              >
                UT
              </div>

              <div
                style={{
                  display:
                    "flex",

                  flexDirection:
                    "column",
                }}
              >
                <span
                  style={{
                    fontSize:
                      25,

                    fontWeight:
                      900,

                    letterSpacing:
                      "-0.7px",
                  }}
                >
                  Solusi Kuliah UT
                </span>

                <span
                  style={{
                    marginTop:
                      3,

                    fontSize:
                      14,

                    color:
                      "#99f6e4",

                    fontWeight:
                      700,
                  }}
                >
                  Khusus Mahasiswa Universitas Terbuka
                </span>
              </div>
            </div>

            <div
              style={{
                display:
                  "flex",

                alignItems:
                  "center",

                padding:
                  "11px 18px",

                borderRadius:
                  999,

                border:
                  "1px solid rgba(94,234,212,0.35)",

                background:
                  "rgba(20,184,166,0.12)",

                color:
                  "#99f6e4",

                fontSize:
                  15,

                fontWeight:
                  800,
              }}
            >
              Konsultasi via WhatsApp
            </div>
          </div>

          {/* HERO COPY */}

          <div
            style={{
              display:
                "flex",

              flexDirection:
                "column",

              marginTop:
                52,

              maxWidth:
                930,
            }}
          >
            <div
              style={{
                display:
                  "flex",

                alignItems:
                  "center",

                width:
                  "fit-content",

                padding:
                  "8px 14px",

                borderRadius:
                  999,

                background:
                  "#fbbf24",

                color:
                  "#422006",

                fontSize:
                  15,

                fontWeight:
                  900,

                letterSpacing:
                  "0.6px",
              }}
            >
              HARGA PROMO SAAT INI
            </div>

            <div
              style={{
                display:
                  "flex",

                marginTop:
                  19,

                fontSize:
                  62,

                lineHeight:
                  1.02,

                letterSpacing:
                  "-3.2px",

                fontWeight:
                  950,
              }}
            >
              Jasa Tugas UT
              <span
                style={{
                  color:
                    "#5eead4",

                  marginLeft:
                    15,
                }}
              >
                Lebih Praktis.
              </span>
            </div>

            <div
              style={{
                display:
                  "flex",

                marginTop:
                  18,

                fontSize:
                  25,

                lineHeight:
                  1.35,

                color:
                  "#dbeafe",

                fontWeight:
                  700,
              }}
            >
              Tuton Lengkap • Diskusi & Tugas per Sesi •
              KARIL • Metode Penelitian
            </div>
          </div>

          {/* BOTTOM */}

          <div
            style={{
              display:
                "flex",

              alignItems:
                "flex-end",

              justifyContent:
                "space-between",

              marginTop:
                "auto",
            }}
          >
            {/* FEATURES */}

            <div
              style={{
                display:
                  "flex",

                gap:
                  10,
              }}
            >
              {[
                "Paket & Harga",
                "Testimoni Chat",
                "Bukti Nilai",
                "Bukti Hasil",
              ].map(
                (
                  label,
                ) => (
                  <div
                    key={
                      label
                    }
                    style={{
                      display:
                        "flex",

                      alignItems:
                        "center",

                      padding:
                        "10px 14px",

                      borderRadius:
                        11,

                      background:
                        "rgba(255,255,255,0.08)",

                      border:
                        "1px solid rgba(255,255,255,0.09)",

                      color:
                        "#e2e8f0",

                      fontSize:
                        14,

                      fontWeight:
                        750,
                    }}
                  >
                    ✓ {label}
                  </div>
                ),
              )}
            </div>

            {/* PRICE CTA */}

            <div
              style={{
                display:
                  "flex",

                flexDirection:
                  "column",

                alignItems:
                  "flex-end",
              }}
            >
              <span
                style={{
                  fontSize:
                    15,

                  color:
                    "#cbd5e1",

                  fontWeight:
                    700,
                }}
              >
                Paket mulai
              </span>

              <span
                style={{
                  marginTop:
                    2,

                  fontSize:
                    43,

                  lineHeight:
                    1,

                  color:
                    "#fbbf24",

                  fontWeight:
                    950,

                  letterSpacing:
                    "-1.8px",
                }}
              >
                Rp100.000
              </span>

              <span
                style={{
                  marginTop:
                    8,

                  fontSize:
                    15,

                  color:
                    "#99f6e4",

                  fontWeight:
                    850,
                }}
              >
                Lihat paket & bukti hasil →
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
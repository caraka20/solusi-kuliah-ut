import type {
  Metadata,
} from "next";

import "sweetalert2/dist/sweetalert2.min.css";

export const metadata: Metadata = {
  title: {
    default:
      "Admin",

    template:
      "%s | Admin Solusi Kuliah UT",
  },

  robots: {
    index:
      false,

    follow:
      false,

    noarchive:
      true,

    noimageindex:
      true,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children:
    React.ReactNode;
}>) {
  return children;
}
"use client";

import Swal, {
  type SweetAlertIcon,
} from "sweetalert2";

/**
 * =====================================
 * BASE SWEET ALERT
 * =====================================
 *
 * Seluruh alert admin menggunakan
 * tampilan yang konsisten dengan
 * dashboard Solusi Kuliah UT.
 */

export const adminSwal =
  Swal.mixin({
    buttonsStyling:
      false,

    reverseButtons:
      true,

    customClass: {
      popup:
        "rounded-[1.75rem] border border-slate-200 bg-white p-2 shadow-2xl",

      title:
        "text-xl font-black tracking-[-0.025em] text-slate-950 sm:text-2xl",

      htmlContainer:
        "text-sm font-medium leading-6 text-slate-600",

      actions:
        "mt-5 flex w-full flex-col-reverse gap-2 px-4 pb-3 sm:flex-row sm:justify-center",

      confirmButton:
        "inline-flex min-h-11 min-w-[130px] items-center justify-center rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-black text-white transition hover:bg-brand-800 focus:outline-none focus:ring-4 focus:ring-brand-100",

      cancelButton:
        "inline-flex min-h-11 min-w-[130px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-black text-slate-600 transition hover:bg-slate-50 hover:text-slate-950 focus:outline-none focus:ring-4 focus:ring-slate-100",

      denyButton:
        "inline-flex min-h-11 min-w-[130px] items-center justify-center rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-black text-white transition hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-100",
    },
  });

/**
 * =====================================
 * TOAST
 * =====================================
 */

export const adminToast =
  Swal.mixin({
    toast:
      true,

    position:
      "top-end",

    showConfirmButton:
      false,

    timer:
      2800,

    timerProgressBar:
      true,

    customClass: {
      popup:
        "rounded-2xl border border-slate-200 bg-white shadow-xl",

      title:
        "text-sm font-black text-slate-950",

      htmlContainer:
        "text-xs font-semibold text-slate-500",
    },

    didOpen: (
      toast,
    ) => {
      toast.addEventListener(
        "mouseenter",
        Swal.stopTimer,
      );

      toast.addEventListener(
        "mouseleave",
        Swal.resumeTimer,
      );
    },
  });

/**
 * =====================================
 * SUCCESS
 * =====================================
 */

export async function showAdminSuccess(
  title:
    string,

  text?:
    string,
) {
  return adminToast.fire({
    icon:
      "success",

    title,

    text,
  });
}

/**
 * =====================================
 * ERROR
 * =====================================
 */

export async function showAdminError(
  title:
    string,

  text?:
    string,
) {
  return adminSwal.fire({
    icon:
      "error",

    title,

    text,

    confirmButtonText:
      "Tutup",
  });
}

/**
 * =====================================
 * WARNING
 * =====================================
 */

export async function showAdminWarning(
  title:
    string,

  text?:
    string,
) {
  return adminSwal.fire({
    icon:
      "warning",

    title,

    text,

    confirmButtonText:
      "Mengerti",
  });
}

/**
 * =====================================
 * INFO
 * =====================================
 */

export async function showAdminInfo(
  title:
    string,

  text?:
    string,
) {
  return adminSwal.fire({
    icon:
      "info",

    title,

    text,

    confirmButtonText:
      "Oke",
  });
}

/**
 * =====================================
 * CONFIRM
 * =====================================
 */

export type AdminConfirmOptions = {
  title:
    string;

  text?:
    string;

  confirmText?:
    string;

  cancelText?:
    string;

  icon?:
    SweetAlertIcon;

  destructive?:
    boolean;
};

export async function confirmAdmin({
  title,
  text,
  confirmText =
    "Ya, lanjutkan",
  cancelText =
    "Batal",
  icon =
    "question",
  destructive =
    false,
}: AdminConfirmOptions) {
  const result =
    await adminSwal.fire({
      icon,

      title,

      text,

      showCancelButton:
        true,

      confirmButtonText:
        confirmText,

      cancelButtonText:
        cancelText,

      focusCancel:
        destructive,

      customClass: {
        popup:
          "rounded-[1.75rem] border border-slate-200 bg-white p-2 shadow-2xl",

        title:
          "text-xl font-black tracking-[-0.025em] text-slate-950 sm:text-2xl",

        htmlContainer:
          "text-sm font-medium leading-6 text-slate-600",

        actions:
          "mt-5 flex w-full flex-col-reverse gap-2 px-4 pb-3 sm:flex-row sm:justify-center",

        confirmButton:
          destructive
            ? "inline-flex min-h-11 min-w-[130px] items-center justify-center rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-black text-white transition hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-100"
            : "inline-flex min-h-11 min-w-[130px] items-center justify-center rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-black text-white transition hover:bg-brand-800 focus:outline-none focus:ring-4 focus:ring-brand-100",

        cancelButton:
          "inline-flex min-h-11 min-w-[130px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-black text-slate-600 transition hover:bg-slate-50 hover:text-slate-950 focus:outline-none focus:ring-4 focus:ring-slate-100",
      },
    });

  return result.isConfirmed;
}

/**
 * =====================================
 * LOADING
 * =====================================
 */

export function showAdminLoading(
  title:
    string,

  text?:
    string,
) {
  void adminSwal.fire({
    title,

    text,

    allowOutsideClick:
      false,

    allowEscapeKey:
      false,

    showConfirmButton:
      false,

    didOpen: () => {
      Swal.showLoading();
    },
  });
}

export function closeAdminAlert() {
  Swal.close();
}
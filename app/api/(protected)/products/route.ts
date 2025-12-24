import { NextResponse } from "next/server";
import { getSession, clearSession } from "@/lib/auth/session";
import { validateToken } from "@/lib/oauth/github";
import { getMockProducts } from "@/lib/products/data";
import type { Product } from "@/lib/products/types";

/**
 * GET /api/products
 * 获取产品列表（需要认证）
 */
export async function GET() {
  try {
    const session = await getSession();

    if (!session || !session.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 验证 token 是否仍然有效
    const isValid = await validateToken(session.accessToken);

    if (!isValid) {
      await clearSession();
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const products: Product[] = getMockProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}


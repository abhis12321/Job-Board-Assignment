import { NextResponse } from "next/server";
import { Users } from "@/db/UserCollectionModel";
import { setJWTUser } from "@/utils/helper";
import { cookies } from "next/headers";
import { constants } from "@/contants/others";

export const POST = async (req) => {
  try {
    const { email, password } = await req.json();
    const user = await Users.findOne({ email, password });
    console.log(email.password);
    if (email == "root@eleganz.com" && password == "Admin@123") {
      setJWTUser({ email, name: user?.name ?? "N/A" });
    } else {
      throw new Error(
        "No user found with given credentials! Please check you credentials or create a new user!"
      );
    }
    return NextResponse.json({ success: true }, { status: 202 });
  } catch (error) {
    console.log("Error :", error.message);
    return NextResponse.json({ message: error.message }, { status: 504 });
  }
};

export const DELETE = async (req) => {
  try {
    (await cookies()).delete(constants.JWT.TOCKEN_NAME);
    return NextResponse.json({ success: true }, { status: 202 });
  } catch (error) {
    console.log("Error :", error.message);
    return NextResponse.json({ message: error.message }, { status: 504 });
  }
};

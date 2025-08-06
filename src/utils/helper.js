import { constants } from "@/contants/others";
import { sign, verify } from "jsonwebtoken";
import { cookies } from "next/headers";

const jwt_secret = constants.JWT.SECRET_KEY ?? "okmncdrtuikmnbv0uytcewsa";

export const getJWTUser = async () => {
  try {
    const all_cookies = await cookies();
    const jwt_tocken = all_cookies.get(constants.JWT.TOCKEN_NAME)?.value;
    const user_details = verify(jwt_tocken, jwt_secret);
    return user_details;
  } catch (error) {
    console.log({ error: error.message });
    return null;
  }
};

export const setJWTUser = async (user_details) => {
  const jwt_tocken = sign({ user_details }, jwt_secret, {
    expiresIn: constants.JWT.TCOKEN_MAX_AGE,
  });
  cookies().set({
    name: constants.JWT.TOCKEN_NAME,
    value: jwt_tocken,
    // secure: process.env.NODE_ENV === 'production' && window.location.protocol === 'https:',
    httpOnly: true,
    sameSite: "Strict",
    maxAge: constants.JWT.TCOKEN_MAX_AGE,
    path: "/",
  });
};

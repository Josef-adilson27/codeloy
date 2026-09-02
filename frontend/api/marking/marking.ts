import { DeveloperRating } from "@/components/mark/types";

export class UserMarking {
  async TeamleadSetRatingForDeveloper(data:DeveloperRating) {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/teamlead_set_rating_for_developer`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
      },
    );

  if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message ||
          `Ошибка ${response.status}: ${response.statusText}`,
      );
    }
    return response.json();
  }
}

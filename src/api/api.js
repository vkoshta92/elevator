export async function fetchHandrails() {
  const res = await fetch(
    "/api/elevatortoolbackend/api/v1/user/handrail?type=admin"
  );

  if (!res.ok) throw new Error("Handrail API failed");

  const json = await res.json();
  return json.data; 
}

export async function fetchCeilings() {
  const res = await fetch(
    "/api/elevatortoolbackend/api/v1/user/ceiling"
  );

  if (!res.ok) throw new Error("Ceiling API failed");

  const json = await res.json();
  return json.data; 
}

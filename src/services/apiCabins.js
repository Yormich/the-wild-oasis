import supabase, { supabaseUrl } from "./supabase";

const TABLE_NAME = "cabins";

export async function getCabins() {
  const { data, error } = await supabase.from(TABLE_NAME).select("*");

  if (error) {
    console.error(error);
    throw new Error(`Cabins couldn't be loaded`);
  }

  return data;
}

export async function createEditCabin(newCabin, id) {
  const hasImagePath = newCabin.image?.startsWith?.(supabaseUrl);

  const imageName = `${Math.random()}-${newCabin.image.name}`.replaceAll(
    "/",
    ""
  );

  const imagePath = hasImagePath
    ? newCabin.image
    : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;

  //1. Create a cabin
  let query = supabase.from(TABLE_NAME);

  // A) CREATE
  if (!id) {
    query = query.insert([{ ...newCabin, image: imagePath }]);
  }

  // B) EDIT
  if (id) {
    query = query.update({ ...newCabin, image: imagePath }).eq("id", id);
  }

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error(`Cabin couldn't be created`);
  }

  //2. Upload the image
  if (hasImagePath) {
    return data;
  }

  const { error: storageError } = await supabase.storage
    .from("cabin-images")
    .upload(imageName, newCabin.image);

  // 3 delete the cabin if there was a storage error
  if (storageError) {
    await deleteCabin(data.id);
    console.error(storageError);
    throw new Error(
      `Cabin image couldn't be uploaded and the cabin was not created `
    );
  }

  return data;
}

export async function deleteCabin(cabinId) {
  const { error } = await supabase.from(TABLE_NAME).delete().eq("id", cabinId);

  if (error) {
    console.error(error);
    throw new Error(`Cabin with id ${cabinId} couldn't be deleted`);
  }
}

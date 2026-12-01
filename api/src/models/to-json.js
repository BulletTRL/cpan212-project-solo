export const toJSONOptions = {
  versionKey: false,
  transform(doc, ret) {
    const { _id, ...fields } = ret;
    return { id: _id.toString(), ...fields };
  },
};

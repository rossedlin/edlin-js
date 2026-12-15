const {compileSchema} = require("json-schema-library");
const schema = require('../Schema/GetCourses.json');
const courseSchema = compileSchema(schema);

/**s
 *
 * @return {Promise<any>}
 */
module.exports = async function GetPageFromSlug(baseUrl, slug) {
    const res = await fetch(baseUrl + '/wp-json/learnpress/v1/courses?slug=' + slug);
    const json = await res.json();

    const {valid} = courseSchema.validate(json);

    if (!valid) {
        return null;
    }
    return json[0];
};

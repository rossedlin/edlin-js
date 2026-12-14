/**
 *
 * @return {Promise<any>}
 */
module.exports = async function GetPosts(baseUrl, args = {}) {
    try {
        const draft = (args["draft"] !== undefined && args["draft"] === true) ? 1 : 0;
        const per_page = (args["per_page"] !== undefined) ? args["per_page"] : 20;
        const tag = (args["tag"] !== undefined) ? args["tag"] : '';

        const url = baseUrl + '/wp-json/headless/v1/newsletters?draft=' + draft
            + '&per_page=' + per_page
            + '&tag=' + tag;

        const postsRes = await fetch(url);

        return await postsRes.json();
    } catch (e) {
        return [];
    }
};

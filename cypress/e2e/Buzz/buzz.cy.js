import BuzzActions from '../../support/actions/BuzzActions';
import BuzzPage from '../../support/pages/Buzz/BuzzPage';
import data from '../../fixtures/buzz.json';

describe('Buzz', () => {
  const buzzActions = new BuzzActions();
  const buzzPage = new BuzzPage();

  beforeEach(() => {
    buzzPage.interceptFeed();
    buzzActions.goToBuzz();
  });

  it('posts a text post', () => {
    const text = `${data.post.textPrefix}${Date.now()}`;

    buzzPage.createTextPost(text);
    buzzPage.deletePost(text);
  });

  it('posts an image post', () => {
    const text = `QA_BUZZ_IMAGE_${Date.now()}`;

    buzzPage.createPhotoPost(data.post.imageFile, text);
    buzzPage.deletePost(text);
  });

  it('posts text and image together', () => {
    const text = `${data.post.bothPrefix}${Date.now()}`;

    buzzPage.createPhotoPost(data.post.imageFile, text);
    buzzPage.deletePost(text);
  });

  it('updates a post', () => {
    const text = `${data.post.textPrefix}${Date.now()}`;
    const updatedText = `${text}${data.post.updatedSuffix}`;

    buzzPage.createTextPost(text);
    buzzPage.editPost(text, updatedText);
    buzzPage.deletePost(updatedText);
  });

  it('deletes a post', () => {
    const text = `${data.post.textPrefix}${Date.now()}`;

    buzzPage.createTextPost(text);
    buzzPage.deletePost(text);
  });

  it('likes a post', () => {
    const text = `${data.like.postPrefix}${Date.now()}`;

    buzzPage.createTextPost(text);
    buzzPage.likePost(text);
    buzzPage.deletePost(text);
  });

  it('comments on a post', () => {
    const text = `${data.comment.postPrefix}${Date.now()}`;

    buzzPage.createTextPost(text);
    buzzPage.commentOnPost(text, data.comment.text);
    buzzPage.deletePost(text);
  });

  it('shares a post', () => {
    const text = `${data.share.postPrefix}${Date.now()}`;
    const shareText = `${data.share.text}_${Date.now()}`;

    buzzPage.createTextPost(text);
    buzzPage.sharePost(text, shareText);
    buzzPage.deletePost(shareText);
    buzzPage.deletePost(text);
  });

  it('filters by most recent posts', () => {
    buzzPage.assertFilterSelected(data.filters.mostRecent);
  });

  it('filters by most liked posts', () => {
    buzzPage.selectFilter(data.filters.mostLiked);
    buzzPage.assertFilterSelected(data.filters.mostLiked);
  });

  it('filters by most commented posts', () => {
    buzzPage.selectFilter(data.filters.mostCommented);
    buzzPage.assertFilterSelected(data.filters.mostCommented);
  });
});

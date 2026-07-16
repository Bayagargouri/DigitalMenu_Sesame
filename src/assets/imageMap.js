export const placeholderImage = require('../../assets/images/placeholder.png');

export function getProductImage(fileName) {

  if (!fileName) return placeholderImage;

  if (typeof fileName === 'string') {
    if (fileName.startsWith('http://') || fileName.startsWith('https://')) {
      return { uri: fileName };
    }

    if (imageMap[fileName]) return imageMap[fileName];
  }

  return placeholderImage;
}


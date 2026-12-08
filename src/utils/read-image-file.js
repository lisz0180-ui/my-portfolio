const MAX_SIZE = 5 * 1024 * 1024;

/**
 * 이미지 파일을 data URL 로 읽습니다.
 * 이미지가 아니거나, 5MB 를 넘거나, 열 수 없으면 안내 문구를 담은 Error 로 실패합니다.
 */
export function readImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('이미지 파일만 올릴 수 있어요.'));
      return;
    }
    if (file.size > MAX_SIZE) {
      reject(new Error('5MB 이하의 이미지를 올려주세요.'));
      return;
    }
    const fail = () => reject(new Error('이미지를 읽지 못했어요. 다른 파일로 시도해주세요.'));
    const reader = new FileReader();
    reader.onerror = fail;
    reader.onload = () => {
      /** 확장자만 이미지인 손상 파일을 걸러냅니다. */
      const image = new Image();
      image.onload = () => resolve(reader.result);
      image.onerror = fail;
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

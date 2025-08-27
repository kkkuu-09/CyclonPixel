/**
 * @desc General file uploader hook based on veact
 * @author Surmon <https://github.com/surmon-china>
 */

import { useRef } from 'veact'
import { useLoading } from 'veact-use'
import { uploadStaticToNodePress, uploadStaticToServer } from '@/apis/system'

const UPLOAD_FILE_SIZE_LIMIT = 3000000

export enum UploadErrorCode {
  FileSizeLimit = 'fileSizeLimit',
  Failure = 'failure'
}

export interface UploaderOptions {
  toServer?: boolean
  onProgress?(percent: number): void
}

export const useUploader = () => {
  const uploading = useLoading()
  const progressing = useRef(false)
  const progress = useRef(0)

  const upload = (file: File, fileName: string | null = null, options?: UploaderOptions) => {
    // file size
    if (file.size > UPLOAD_FILE_SIZE_LIMIT) {
      return Promise.reject({ code: UploadErrorCode.FileSizeLimit })
    }

    progressing.value = true
    progress.value = 0

    // upload file
    const _fileName = (fileName ?? file.name).replace(/ /gi, '')
    console.debug('[upoader]', 'Start uploading:', _fileName)
    return uploading.promise(
      options?.toServer
        ? uploadStaticToServer({
            file,
            name: _fileName,
            onProgress: (_progress) => {
              console.debug('[upoader]', 'New upload progress:', _progress)
              progressing.value = true
              progress.value = _progress * 100
              options?.onProgress?.(_progress)
            }
          })
            .then((result) => {
              console.debug('[upoader]', 'Upload completed:', result.filekey)
              return result
            })
            .catch((error) => {
              console.warn('[upoader]', 'Upload failed:', error)
              return Promise.reject({
                code: UploadErrorCode.Failure,
                error
              })
            })
            .finally(() => {
              progressing.value = false
            })
        : uploadStaticToNodePress({
            file,
            name: _fileName,
            onProgress: (_progress) => {
              console.debug('[upoader]', 'New upload progress:', _progress)
              progressing.value = true
              progress.value = _progress * 100
              options?.onProgress?.(_progress)
            }
          })
            .then((result) => {
              console.debug('[upoader]', 'Upload completed:', result.url)
              return result
            })
            .catch((error) => {
              console.warn('[upoader]', 'Upload failed:', error)
              return Promise.reject({
                code: UploadErrorCode.Failure,
                error
              })
            })
            .finally(() => {
              progressing.value = false
            })
    )
  }

  return {
    upload,
    uploading,
    progressing,
    progress
  }
}

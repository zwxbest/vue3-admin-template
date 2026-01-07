import request from '@/utils/request'

// 登录接口
export function loginApi(data) {
  return request({
    url: '/login',
    method: 'post',
    data
  })
}

// 获取用户信息
export function getUserInfoApi() {
  return request({
    url: '/user/info',
    method: 'get'
  })
}

// 退出登录
export function logoutApi() {
  return request({
    url: '/login/logout',
    method: 'post'
  })
}

// 获取用户列表
export function getUserListApi(params) {
  return request({
    url: '/user/list',
    method: 'get',
    params
  })
}

// 删除用户
export function deleteUserApi(id) {
  return request({
    url: `/user/${id}`,
    method: 'delete'
  })
}

// 批量删除用户
export function batchDeleteUserApi(ids) {
  return request({
    url: '/user/batch',
    method: 'delete',
    data: { ids }
  })
}
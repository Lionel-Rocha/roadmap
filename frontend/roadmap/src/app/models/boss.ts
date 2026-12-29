export interface Boss{
    id: string,
    lifeAreaId: string,
    name: string,
    description: string,
    status: string,
    creationDate: string,
    completedAt: string
}

export interface BossCreationRequest {
    lifeAreaId: string,
    name: string,
    description: string
}

 // #type - Schedule data received from the API
export interface ScheduleData {

    title: string;

    heroImage: string | null;

    trainer: {

        name: string;

        bio: string | null;

        profileImage: string | null;

    } | null;

}

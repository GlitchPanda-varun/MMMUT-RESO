import { useRouter } from "next/router"

export default function AboutPage() {
    const router = useRouter()
    return router.push("/about/MMMUT")
}
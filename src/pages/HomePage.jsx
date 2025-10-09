import DashobardHeader from "../components/DashboardHeader";
import SearchForm from "../components/SearchForm";
import TabsNavigation from "../components/TabsNavigation";



export default function HomePage(){

    return(
        <div>
        <DashobardHeader />
        <SearchForm />
        <TabsNavigation />
        <div className="h-100">

        </div>
        </div>
    )
}
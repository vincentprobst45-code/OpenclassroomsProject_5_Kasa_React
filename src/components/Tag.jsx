import '../css/tag.scss'

function Tag(props){
    const {tagName} = props
    return(<div className="tag-container">
        <p className="tag-name">{tagName}</p>
    </div>)
}
export default Tag
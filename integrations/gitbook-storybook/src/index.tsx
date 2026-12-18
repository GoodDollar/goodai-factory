import { createComponent, createIntegration } from '@gitbook/runtime';
import { toStoryCanvas } from './story-url.mjs';

const storybookDemo = createComponent<{ storyUrl?: string }>({
    componentId: 'storybook-demo',

    async action(element, action) {
        if (action.action === '@link.unfurl' && toStoryCanvas(action.url)) {
            return { props: { storyUrl: action.url } };
        }
        return element;
    },

    async render({ props }) {
        const canvas = toStoryCanvas(props.storyUrl);
        return (
            <block>
                {canvas ? (
                    <webframe source={{ url: canvas }} aspectRatio={4 / 5} />
                ) : (
                    <text>Add a link to a GoodWidget Storybook story.</text>
                )}
            </block>
        );
    },
});

export default createIntegration({ components: [storybookDemo] });
